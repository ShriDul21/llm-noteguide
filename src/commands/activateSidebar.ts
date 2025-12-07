import { VIEW_TYPE } from "../ui/sidebar";

export async function activateSidebar(this: any) {
    const rightLeaf =
        this.app.workspace.getRightLeaf(false) ??
        this.app.workspace.getRightLeaf(true);

    await rightLeaf.setViewState({
        type: VIEW_TYPE,
        active: true,
    });

    this.app.workspace.revealLeaf(rightLeaf);
}