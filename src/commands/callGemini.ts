import { NoteGuideSettings } from "../settings";
import { GoogleGenAI } from "@google/genai";

export async function callGemini(plugin : any, userPrompt: string, fileText: string, settings: NoteGuideSettings): Promise<string> {
	try {
		const ai = new GoogleGenAI({
			apiKey: plugin.settings.apiKey,
		});

		const response = await ai.models.generateContent({
			model: "gemini-2.5-flash",

			config: {
			  systemInstruction: plugin.settings.systemPrompt,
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

		return response.text ?? "(no response)";
	} catch (err) {
		return "ERROR: " + err;
				}
}