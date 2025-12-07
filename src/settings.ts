import { App, PluginSettingTab, Setting } from "obsidian";
import NoteGuidePlugin from "./main";

export interface NoteGuideSettings {
	apiKey: string;
	systemPrompt: string;
}

export const DEFAULT_SETTINGS: NoteGuideSettings = {
	apiKey: "",
	systemPrompt: "You are a helpful AI assistant.",
};


export class NoteGuideSettingTab extends PluginSettingTab {
    plugin: NoteGuidePlugin;

    constructor(app: App, plugin: NoteGuidePlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        const { containerEl } = this;
        containerEl.empty();

        containerEl.createEl("h2", { text: "Gemini Settings" });

        new Setting(containerEl)
            .setName("Gemini API Key")
            .setDesc("Your Gemini API key.")
            .addText((text) =>
                text
                    .setPlaceholder("API Key")
                    .setValue(this.plugin.settings.apiKey)
                    .onChange(async (value) => {
                        this.plugin.settings.apiKey = value.trim();
                        await this.plugin.saveSettings();
                    })
            );

        new Setting(containerEl)
            .setName("System Prompt")
            .setDesc("Defines AI behavior.")
            .addTextArea((text) =>
                text
                    .setPlaceholder("You are an expert writing coach...")
                    .setValue(this.plugin.settings.systemPrompt)
                    .onChange(async (value) => {
                        this.plugin.settings.systemPrompt = value.trim();
                        await this.plugin.saveSettings();
                    })
            );
    }
}
