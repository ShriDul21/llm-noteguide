import { App, MarkdownRenderer } from "obsidian";
export async function renderMarkdown(app: App, markdown: string, container: HTMLElement) {
    container.empty();
    await MarkdownRenderer.render(app, markdown, container, "/", null);
}
