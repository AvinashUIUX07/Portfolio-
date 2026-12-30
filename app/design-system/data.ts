import type { CSSProperties } from "react";

// Figma variable names are "color/<name>". Each group is [name, value].
export const groups: { group: string; items: [string, string][] }[] = [
  { group: "Brand", items: [["primary", "#2563EB"], ["primary-hover", "#1D4ED8"], ["primary-pressed", "#1E40AF"], ["primary-subtle", "#DBEAFE"], ["on-primary", "#FFFFFF"], ["secondary", "#14B8A6"], ["secondary-hover", "#0D9488"], ["secondary-subtle", "#CCFBF1"], ["on-secondary", "#042F2E"]] },
  { group: "Surface", items: [["background", "#FFFFFF"], ["surface", "#F9FAFB"], ["surface-raised", "#FFFFFF"], ["surface-sunken", "#F3F4F6"], ["overlay", "#11182799"]] },
  { group: "Text", items: [["text-primary", "#111827"], ["text-secondary", "#6B7280"], ["text-tertiary", "#9CA3AF"], ["text-disabled", "#D1D5DB"], ["text-inverse", "#FFFFFF"], ["text-link", "#2563EB"]] },
  { group: "Border", items: [["border", "#D1D5DB"], ["border-subtle", "#E5E7EB"], ["border-strong", "#9CA3AF"], ["border-focus", "#2563EB"]] },
  { group: "Status", items: [["success", "#16A34A"], ["success-subtle", "#DCFCE7"], ["success-text", "#166534"], ["error", "#DC2626"], ["error-subtle", "#FEE2E2"], ["error-text", "#991B1B"], ["warning", "#F59E0B"], ["warning-subtle", "#FEF3C7"], ["warning-text", "#92400E"], ["info", "#0284C7"], ["info-subtle", "#E0F2FE"], ["info-text", "#075985"]] },
];

export const all = groups.flatMap((g) => g.items);

export const numbers: { group: string; items: [string, number][] }[] = [
  { group: "spacing", items: [["0", 0], ["1", 4], ["2", 8], ["3", 12], ["4", 16], ["5", 20], ["6", 24], ["8", 32], ["10", 40], ["12", 48], ["16", 64], ["20", 80]] },
  { group: "radius", items: [["sm", 4], ["md", 8], ["lg", 12], ["xl", 16], ["full", 999]] },
  { group: "size", items: [["icon-sm", 16], ["icon-md", 20], ["icon-lg", 24], ["control", 44]] },
  { group: "border-width", items: [["default", 1], ["focus", 2]] },
];
export const strings: [string, string][] = [["font/family", "Inter"], ["font/heading", "Inter"], ["font/body", "Inter"], ["app/name", "Saksham AI"], ["button/primary-label", "Get Started"], ["button/secondary-label", "Learn More"], ["input/email-placeholder", "name@example.com"], ["empty-state/title", "No projects yet"]];
export const booleans: [string, boolean][] = [["mode/dark", false], ["component/disabled", false], ["component/loading", false], ["navigation/collapsed", false], ["banner/visible", true], ["modal/open", false], ["form/has-error", false], ["tooltip/visible", false]];
export const numberCount = numbers.reduce((n, g) => n + g.items.length, 0);
export const total = all.length + numberCount + strings.length + booleans.length;
export const text = Object.fromEntries(strings);
// Dark mode gives the same variable names different values.
export const dark: Record<string, string> = {
  primary: "#3B82F6", "primary-hover": "#60A5FA", "primary-pressed": "#93C5FD", "primary-subtle": "#172554", "on-primary": "#0B1220",
  secondary: "#2DD4BF", "secondary-hover": "#5EEAD4", "secondary-subtle": "#134E4A", "on-secondary": "#042F2E",
  background: "#0B1220", surface: "#111827", "surface-raised": "#1F2937", "surface-sunken": "#030712", overlay: "#000000B3",
  "text-primary": "#F9FAFB", "text-secondary": "#9CA3AF", "text-tertiary": "#6B7280", "text-disabled": "#4B5563", "text-inverse": "#111827", "text-link": "#60A5FA",
  border: "#374151", "border-subtle": "#1F2937", "border-strong": "#6B7280", "border-focus": "#60A5FA",
  success: "#22C55E", "success-subtle": "#14532D", "success-text": "#BBF7D0",
  error: "#F87171", "error-subtle": "#7F1D1D", "error-text": "#FECACA",
  warning: "#FBBF24", "warning-subtle": "#78350F", "warning-text": "#FDE68A",
  info: "#38BDF8", "info-subtle": "#0C4A6E", "info-text": "#BAE6FD",
};
// The sample screens read the values as CSS variables.
export const cssVars = (value: (name: string, light: string) => string) => Object.fromEntries(all.map(([name, light]) => [`--color-${name}`, value(name, light)])) as CSSProperties;
export const modes = [
  { name: "Light", vars: cssVars((_, light) => light) },
  { name: "Dark", vars: cssVars((name) => dark[name]) },
];

export const weights: Record<number, string> = { 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold" };
// Figma text style name, sample, size, weight.
export const textStyles: [string, string, number, number][] = [
  ["Display/Default", "Display", 48, 700],
  ["Heading/H1", "Heading one", 40, 700],
  ["Heading/H2", "Heading two", 32, 600],
  ["Heading/H3", "Heading three", 24, 600],
  ["Heading/H4", "Heading four", 20, 600],
  ["Heading/H5", "Heading five", 18, 500],
  ["Body/Large", "Large body text for introductions.", 18, 400],
  ["Body/Default", "Body text for most of the interface.", 16, 400],
  ["Body/Small", "Small body text for supporting details.", 14, 400],
  ["Caption/Default", "Caption under an image or a field.", 12, 400],
  ["Button/Default", "Button label", 14, 600],
  ["Label/Default", "Field label", 12, 500],
];

