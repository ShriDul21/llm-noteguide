import { NoteGuideSettings } from "../settings";
import { GoogleGenAI } from "@google/genai";


export async function runGeminiStream(userPrompt: string, fileText: string, settings: NoteGuideSettings, onToken: (text: string) => void) {
    const ai = new GoogleGenAI({
        apiKey: settings.apiKey,
    });

    const stream = await ai.models.generateContentStream({
        model: "gemini-2.5-flash",

        config: {
            systemInstruction: settings.systemPrompt,
        },

        contents: [
            {
                role: "user",
                parts: [
                    { text: userPrompt },
                    { text: "\n\n---\n\n### FILE CONTENT\n" + fileText },
                ],
            },
        ],
    });

    // Consume stream
    for await (const chunk of stream) {
        const text = chunk.text;
        if (text) onToken(text);
    }
}