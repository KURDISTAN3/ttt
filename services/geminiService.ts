import { GoogleGenAI, Type } from "@google/genai";
import { Category, VerificationResult, Language } from '../types';

const apiKey = process.env.API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

if (!apiKey) {
  console.error("API_KEY environment variable not set. AI verification will be disabled.");
}

export const verifyAnswer = async (
  answer: string, 
  category: Category, 
  letter: string, 
  language: Language,
  apiErrorMessage: string,
  apiKeyMissingMessage: string
): Promise<VerificationResult> => {

  if (!ai) {
    return {
      isValid: false,
      reason: apiKeyMissingMessage,
    };
  }

  const languageMap: Record<Language, string> = {
    ku: 'Kurdish',
    en: 'English',
    ar: 'Arabic',
  };
  const currentLanguageName = languageMap[language];

  const systemInstruction = `You are a strict game validator for a multilingual word game. Your task is to determine if a user's answer is a valid and well-known example for a given category and starting letter.

- The answer must belong to the specified category.
- The answer must be in the specified language.
- The answer must start with the specified letter.
- If the answer is valid, you MUST provide a simple, one or two-word English translation of the answer. This is for fetching an image.
- If the answer is invalid, you MUST provide a brief, helpful reason in the same language as the user's answer.

You MUST provide your response ONLY in the JSON format defined by the schema. Do not add any markdown formatting, extra text, or explanations.`;

  const contents = `Validate this answer:
- Category: ${category}
- Starting Letter: ${letter}
- Language: ${currentLanguageName}
- Answer: ${answer}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isValid: {
              type: Type.BOOLEAN,
              description: "True if the answer is correct, false otherwise."
            },
            reason: {
              type: Type.STRING,
              description: `A brief reason in ${currentLanguageName} explaining why the answer is incorrect. Should be an empty string if the answer is correct.`
            },
            englishTranslation: {
                type: Type.STRING,
                description: "A simple English translation of the valid answer (e.g., 'car', 'lion', 'Erbil'). Should be an empty string if the answer is invalid."
            }
          },
          required: ["isValid", "reason", "englishTranslation"]
        },
      },
    });

    let jsonText = response.text.trim();
    // The model might still wrap the JSON in markdown backticks, so we clean it.
    if (jsonText.startsWith('```json')) {
        jsonText = jsonText.substring(7, jsonText.length - 3).trim();
    } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.substring(3, jsonText.length - 3).trim();
    }
    
    const jsonResponse = JSON.parse(jsonText);

    // Validate the structure of the parsed JSON to prevent silent failures
    if (
      typeof jsonResponse.isValid !== 'boolean' ||
      typeof jsonResponse.reason !== 'string' ||
      typeof jsonResponse.englishTranslation !== 'string'
    ) {
      console.error("Invalid JSON structure received from API:", jsonResponse);
      return {
        isValid: false,
        reason: apiErrorMessage,
      };
    }

    return jsonResponse as VerificationResult;

  } catch (error) {
    console.error("Error verifying answer:", error);
    return {
      isValid: false,
      reason: apiErrorMessage
    };
  }
};