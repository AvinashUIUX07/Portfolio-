// Line icons on a 24px grid, drawn in the Lucide style.
const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`;
const user = `${c(12, 8, 4)}M4 21c0-4 4-6 8-6s8 2 8 6`;
const half = `${c(9, 8, 4)}M2 21c0-4 3-6 7-6`;
const file = "M6 3h8l5 5v13H6zM14 3v5h5";

export const iconGroups: [string, [string, string][]][] = [
  ["Navigation", [["Home", "M4 11l8-7 8 7v9h-5v-6H9v6H4z"], ["Dashboard", "M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z"], ["Menu", "M4 6h16M4 12h16M4 18h16"], ["Search", `${c(11, 11, 7)}M20 20l-4-4`], ["Settings", `${c(12, 12, 3)}M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3`], ["Bell", "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 21h4"], ["Calendar", "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"], ["Chevron", "M9 6l6 6-6 6"], ["Arrow", "M5 12h14M13 6l6 6-6 6"]]],
  ["User", [["User", user], ["Users", `${c(9, 8, 4)}M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M18 15c3 1 4 3 4 6`], ["User plus", `${half}M18 12v8M14 16h8`], ["User circle", `${c(12, 12, 9)}${c(12, 10, 3)}M6 19c1-3 4-4 6-4s5 1 6 4`], ["User settings", `${half}${c(18, 17, 2)}M18 13v2M18 19v2M14 17h2M20 17h2`], ["User check", `${half}M14 17l3 3 5-6`]]],
  ["Communication", [["Mail", "M4 6h16v12H4zM4 7l8 6 8-6"], ["Message", "M4 5h16v11H9l-5 4z"], ["Phone", "M6 3h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"], ["Send", "M21 3L3 10l8 3 3 8zM21 3L11 13"], ["Chat", "M3 4h12v9H8l-5 4zM15 9h6v11l-4-3h-7v-4"], ["Video", "M3 6h12v12H3zM15 10l6-3v10l-6-3"]]],
  ["Action", [["Plus", "M12 5v14M5 12h14"], ["Minus", "M5 12h14"], ["Edit", "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"], ["Delete", "M4 7h16M9 4h6M6 7l1 13h10l1-13M10 11v5M14 11v5"], ["Copy", "M9 9h11v11H9zM5 15H4V4h11v1"], ["Download", "M12 4v11M7 11l5 5 5-5M5 20h14"], ["Upload", "M12 16V5M7 10l5-5 5 5M5 20h14"], ["Share", `${c(6, 12, 2)}${c(18, 5, 2)}${c(18, 19, 2)}M8 11l8-5M8 13l8 5`], ["Filter", "M3 5h18l-7 8v6l-4-2v-4z"], ["Sort", "M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4"]]],
  ["File", [["File", file], ["Folder", "M3 6h7l2 3h9v10H3z"], ["Image", `M4 4h16v16H4z${c(9, 9, 2)}M4 17l5-5 4 4 3-3 4 4`], ["PDF", `${file}M9 18v-5h2a1.5 1.5 0 0 1 0 3H9`], ["Document", `${file}M9 12h7M9 16h7`], ["Attachment", "M19 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"]]],
];
