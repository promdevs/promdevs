export const studioTools = [
  { name: "Replit", logo: "replit.svg" },
  { name: "Lovable", logo: "lovable.svg" },
  { name: "Figma", logo: "figma.svg" },
  { name: "Framer", logo: "framer.svg" },
  { name: "Bolt", logo: "bolt.svg", wordmark: true },
  { name: "Claude", logo: "claude.svg", typography: "serif" },
  { name: "Codex", logo: "codex.svg", typography: "mono" },
  { name: "Base44", logo: "base44.svg" },
  { name: "Cursor", logo: "cursor.svg" },
] as const;

export function isPublicProjectTool(name: string) {
  const key = name.trim().toLowerCase();
  return key !== "anything" && key !== "anything.com";
}
