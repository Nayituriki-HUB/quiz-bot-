
import { GoogleGenAI, Type } from "@google/genai";
import { Quiz, Question } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizSchema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      description: "An array of 5 multiple-choice quiz questions.",
      items: {
        type: Type.OBJECT,
        properties: {
          questionText: {
            type: Type.STRING,
            description: "The text of the quiz question. If this is an image-based question, this text should reference the image (e.g., 'What is shown in this image?')."
          },
          imagePrompt: {
            type: Type.STRING,
            description: "A detailed prompt for an AI image generator. This should be null for text-only questions. Only provide a prompt for one of the five questions."
          },
          options: {
            type: Type.ARRAY,
            description: "An array of 4 possible string answers.",
            items: { type: Type.STRING }
          },
          correctAnswerIndex: {
            type: Type.INTEGER,
            description: "The 0-based index of the correct answer in the 'options' array."
          }
        },
        required: ["questionText", "options", "correctAnswerIndex"]
      }
    }
  },
  required: ["questions"]
};


export const generateQuiz = async (topic: string): Promise<Quiz> => {
  try {
    const prompt = `Generate a 5-question multiple-choice quiz about ${topic}. One of the five questions must be an image-based question. For that one question, provide a questionText that refers to an image (e.g., "What landmark is this?") AND a detailed imagePrompt for an AI image generator to create a picture for the question. For the other four questions, the imagePrompt field must be null.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
      },
    });

    const jsonText = response.text.trim();
    // A type assertion is needed here because we are dynamically adding imageUrl
    const quizData: { questions: (Question & { imagePrompt?: string })[] } = JSON.parse(jsonText);

    if (!quizData.questions || !Array.isArray(quizData.questions) || quizData.questions.length === 0) {
        throw new Error("Invalid quiz data structure received from API.");
    }

    for (const question of quizData.questions) {
      if (question.imagePrompt && typeof question.imagePrompt === 'string') {
        try {
          const imageResponse = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: question.imagePrompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '16:9',
            },
          });
          
          if (imageResponse.generatedImages && imageResponse.generatedImages.length > 0) {
              const base64ImageBytes: string = imageResponse.generatedImages[0].image.imageBytes;
              question.imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
          }
        } catch(imageError) {
            console.error(`Failed to generate image for prompt: "${question.imagePrompt}". Skipping image.`, imageError);
        } finally {
            delete question.imagePrompt; 
        }
      }
    }
    
    return quizData as Quiz;

  } catch (error) {
    console.error("Error generating quiz:", error);
    if (error instanceof Error && error.message.includes('429')) {
       throw new Error("API rate limit exceeded. Please wait a moment before trying again.");
    }
    throw new Error("Failed to generate quiz. The topic might be too specific or an API is currently unavailable. Please try again.");
  }
};
