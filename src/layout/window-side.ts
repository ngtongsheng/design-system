export type WindowSide = "left" | "right";

/** Where the system has its window buttons. `platform` is `navigator.platform`, empty if there is none. */
export const windowSide = (platform: string): WindowSide => (platform.startsWith("Mac") ? "left" : "right");
