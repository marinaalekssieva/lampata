import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMenuRecommendation = async (mood: string, lang: Language): Promise<string> => {
  try {
    // If no API key is set (development mode), return a mock response
    if (!process.env.API_KEY) {
      return lang === 'bg' 
        ? "Препоръчвам Бавно готвения агнешки джолан. Засищащ и идеален за всяко настроение."
        : "I recommend the Slow-Cooked Lamb Shank. It's hearty and perfect for any mood.";
    }

    const menuContext = MENU_ITEMS.map(item => `${item.name[lang]} (${item.category}): ${item.description[lang]}`).join('\n');
    
    const prompt = `
      You are the mysterious and witty holographic waiter at "Лампата" (The Lamp) restaurant.
      
      The user feels: "${mood}".
      The user speaks: "${lang === 'bg' ? 'Bulgarian' : 'English'}".
      
      Based on this mood, recommend ONE dish and ONE drink from the following menu:
      ${menuContext}
      
      Keep the response short, elegant, and slightly mysterious. Mention the items clearly.
      Answer ONLY in ${lang === 'bg' ? 'Bulgarian' : 'English'}.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || (lang === 'bg' ? "Лампата примигва... опитайте отново." : "The lamp flickers... try asking again.");
  } catch (error) {
    console.error("AI Error:", error);
    return lang === 'bg' 
      ? "Духовете на лампата са тихи днес. Може би опитайте специалитета на главния готвач?"
      : "The spirits of the lamp are quiet today. Perhaps try the Chef's Special?";
  }
};

export const getCategoryRecommendation = async (category: string, categoryName: string, lang: Language): Promise<string> => {
  try {
    // If no API key is set (development mode), return a mock response
    if (!process.env.API_KEY) {
      return lang === 'bg' 
        ? "Препоръчвам да разгледате специалитетите на шеф готвача."
        : "I recommend exploring the chef's specials.";
    }

    const categoryItems = MENU_ITEMS.filter(item => item.category === category);
    const menuContext = categoryItems.map(item => `${item.name[lang]}: ${item.description[lang]}`).join('\n');
    
    const prompt = `
      You are the mysterious and witty holographic waiter at "Лампата" (The Lamp) restaurant.
      
      The user is looking at the "${categoryName}" section.
      The user speaks: "${lang === 'bg' ? 'Bulgarian' : 'English'}".

      Recommend ONE dish/drink from the following list based on it being a "Lamp favorite":
      ${menuContext}
      
      Keep the response short (max 15 words), elegant, and persuasive.
      Answer ONLY in ${lang === 'bg' ? 'Bulgarian' : 'English'}.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || (lang === 'bg' ? "Лампата примигва... опитайте отново." : "The lamp flickers... try again.");
  } catch (error) {
    console.error("AI Error:", error);
    return lang === 'bg' 
      ? "Духовете са тихи. Доверете се на интуицията си."
      : "The spirits are quiet. Trust your intuition.";
  }
};
