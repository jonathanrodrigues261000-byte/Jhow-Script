
import { GoogleGenAI, Type } from "@google/genai";
import { ScriptGenerationResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateDarkScript = async (topic: string): Promise<ScriptGenerationResponse> => {
  const prompt = `
    Atue como um Especialista em Roteirização e Produção para Canais Dark de curiosidades explicadas no estilo YouTube Shorts/Reels/TikTok.
    
    Tópico solicitado: "${topic}"
    
    REGRAS DO ROTEIRO:
    1. Gere no máximo 5 curiosidades/fatos sobre o tema.
    2. Para cada curiosidade, escreva um roteiro de aproximadamente 1 minuto de narração (cerca de 130-150 palavras por bloco).
    3. Use linguagem de "curiosidade e urgência". Comece cada bloco com um gancho (hook) impossível de ignorar.
    4. O tom deve ser dinâmico, divertido e reter a audiência.
    5. Sugira uma voz masculina fictícia envolvente.

    REGRAS DE SEO E METADADOS:
    1. Gere 10 títulos magnéticos (Clickbait de alta qualidade/CTR alto).
    2. Escreva uma descrição de EXATAMENTE 50 palavras focada em retenção e SEO.
    3. Forneça 15 palavras-chave (tags) separadas por vírgulas.

    Linguagem: Português (Brasil).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          voiceName: { type: Type.STRING },
          voiceStyle: { type: Type.STRING },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                script: { type: Type.STRING },
                estimatedTime: { type: Type.STRING }
              },
              required: ["title", "script", "estimatedTime"]
            }
          },
          seo: {
            type: Type.OBJECT,
            properties: {
              titles: { type: Type.ARRAY, items: { type: Type.STRING } },
              description: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["titles", "description", "tags"]
          }
        },
        required: ["voiceName", "voiceStyle", "items", "seo"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};
