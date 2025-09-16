
import { GoogleGenAI, Type } from "@google/genai";
import { Machine, MachineWithCategory } from '../types';
import { MUSCLE_CATEGORIES } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const categorizeMachines = async (machines: Machine[]): Promise<MachineWithCategory[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const model = "gemini-2.5-flash";

  const prompt = `Przeanalizuj poniższą listę maszyn na siłownię i przypisz każdą z nich do jednej, głównej kategorii mięśniowej z podanej listy. Zwróć pełną listę maszyn z dodanym kluczem 'category' do każdego obiektu maszyny.

Kategorie: ${JSON.stringify(MUSCLE_CATEGORIES)}

Maszyny: ${JSON.stringify(machines)}
`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        // FIX: Update responseSchema to include all properties from the Machine interface and correctly handle optional fields. This ensures the returned data structure is complete and correct.
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              code: { type: Type.STRING },
              name: { type: Type.STRING },
              series: { type: Type.STRING },
              muscles: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              link: { type: Type.STRING },
              imageUrl: { type: Type.STRING },
              category: {
                type: Type.STRING,
                description: "Główna grupa mięśniowa z podanej listy kategorii.",
              },
            },
            required: ["code", "name", "series", "muscles", "category"],
          },
        },
      },
    });

    const jsonString = response.text;
    const result = JSON.parse(jsonString);
    return result as MachineWithCategory[];
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to categorize machines. Please check the console for more details.");
  }
};
