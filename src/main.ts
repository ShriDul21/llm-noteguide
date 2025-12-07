import {Plugin,} from "obsidian";
import { NoteGuideSidebarView, VIEW_TYPE } from "./ui/sidebar";
import { NoteGuideSettingTab, NoteGuideSettings, DEFAULT_SETTINGS } from "./settings";
import { activateSidebar } from "./commands/activateSidebar";

export default class NoteGuidePlugin extends Plugin {
    settings: NoteGuideSettings;

    async onload() {
        await this.loadSettings();

        // Register the sidebar view
        this.registerView(
            VIEW_TYPE,
            (leaf) => new NoteGuideSidebarView(leaf, this.settings)
        );

        // Add command to open sidebar
        this.addCommand({
            id: "open-noteguide-sidebar",
            name: "Open NoteGuide Sidebar",
            callback: () => activateSidebar.call(this),
        });

        // Settings
        this.addSettingTab(new NoteGuideSettingTab(this.app, this));
    }

    async loadSettings() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    }

    async saveSettings() {
        await this.saveData(this.settings);
    }
}



