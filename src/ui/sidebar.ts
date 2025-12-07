import {MarkdownView, Notice, ItemView, WorkspaceLeaf } from "obsidian";
import { NoteGuideSettings } from "../settings";
import { callGemini } from "../commands/callGemini";
import { renderMarkdown } from "src/utils/renderMarkdown";
import { runGeminiStream } from "src/utils/streamGemini";

export const VIEW_TYPE = "NOTEGUIDE_VIEW";

export class NoteGuideSidebarView extends ItemView {
    settings: NoteGuideSettings;

    constructor(leaf: WorkspaceLeaf, settings: NoteGuideSettings) {
        super(leaf);
        this.settings = settings;
    }

    getViewType() {
        return VIEW_TYPE;
    }

    getDisplayText() {
        return "Gemini AI";
    }

	getCurrentMarkdown(): MarkdownView | null {
	    const leaves = this.app.workspace.getLeavesOfType("markdown");
	    if (leaves.length === 0) return null;

	    // Prefer the last active non-sidebar leaf
	    for (const leaf of leaves) {
	        if (leaf.view instanceof MarkdownView) {
	            return leaf.view;
	        }
	    }

	    return null;
	}


    async onOpen() {
        const container = this.containerEl.children[1];
        container.empty();

        container.createEl("h2", { text: "NoteGuide" });

        // USER PROMPT
        const promptEl = container.createEl("textarea", {
            attr: { style: "width:100%;height:80px;" },
        });
		promptEl.placeholder = "Enter your prompt for Gemini...";

		const outputWrapper = container.createDiv({
		    cls: "ai-output-wrapper",
		        
		});

		let outputEl = outputWrapper.createDiv({cls: "ai-output",});


        // SEND BUTTON
        const button = container.createEl("button", {
            text: "Send to Gemini",
            cls: "mod-cta ai-send-button",
        });

        button.onclick = async () => {
            const userPrompt = promptEl.value.trim();
            if (!userPrompt) {
                new Notice("Enter a prompt first.");
                return;
            }

            if (!this.settings.apiKey) {
                new Notice("Missing Gemini API key in settings.");
                return;
            }

            const view = this.getCurrentMarkdown();
            if (!view) {
                new Notice("No active Markdown file.");
                return;
            }

            const fileText = view.editor.getValue();

            button.disabled = true;
            button.textContent = "Thinking...";

            // let ai_output = await callGemini(this, userPrompt, fileText, this.settings);
			// await renderMarkdown(this.app, ai_output, outputEl);

			let buffer = ""; // accumulates raw markdown text

		    try {
		        await runGeminiStream(
		            userPrompt,
		            fileText,
					this.settings,
		            async (text: string) => {
		                buffer += text;
		                await renderMarkdown(this.app, buffer, outputEl);
						outputWrapper.scrollTop = outputWrapper.scrollHeight;
		            });
		    } catch (err) {
		        await renderMarkdown(this.app, "ERROR: " + err, outputEl);
		    }

            button.disabled = false;
            button.textContent = "Send to Gemini";
        };
    }

    async onClose() {}
}