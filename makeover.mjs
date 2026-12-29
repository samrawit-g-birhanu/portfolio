// Run once from your project root, on the original code: node makeover.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import path from "node:path";

const palette = [
	["bg-white text-portfolio-bg", "bg-[#30372F] text-[#fff]"], // nav tooltip
	["text-white/20", "text-[#89977B]"],
	["text-white/80", "text-[#4F584C]"],
	["text-gray-700 mb-8", "text-[#718163] mb-8"], // second heading line
	["bg-portfolio-bg", "bg-[#F5F6F1]"],
	["bg-portfolio-card/95", "bg-white/95"],
	["bg-portfolio-card", "bg-[#EBEEE5]"],
	["bg-portfolio-secondary", "bg-white"],
	["bg-portfolio-input", "bg-[#FBFCF9]"],
	["text-gray-900", "text-[#30372F]"],
	["text-gray-800", "text-[#30372F]"],
	["text-gray-700", "text-[#636B5E]"],
	["text-gray-600", "text-[#4F584C]"],
	["text-gray-500", "text-[#636B5E]"],
	["text-gray-400", "text-[#4F584C]"],
	["text-gray-300", "text-[#3F473B]"],
	["bg-white/[0.02]", "bg-white"],
	["bg-white/5", "bg-[#EBEEE5]"],
	["bg-white/10", "bg-[#E2E7DA]"],
	["bg-white/15", "bg-[#D5DCCB]"],
	["border-portfolio-border", "border-[#E2E7DC]"],
	["border-white/10", "border-[#E2E7DC]"],
	["bg-lime-400", "bg-[#D5D9C9]"],
	["text-green-500", "text-[#5F6F52]"],
	["text-yellow-500", "text-[#75653C]"],
	["shadow-black/20", "shadow-[#30372F]/5"],
	["font-black tracking-normal uppercase", "font-bold tracking-tight"],
	["font-black uppercase", "font-bold"],
];

// darker sage than the swatch, so white button text stays readable
const accent = { 500: "#5F6F52", 600: "#4E5C43", 700: "#3F4B36" };

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function restyle(code) {
	// 1. White text becomes charcoal, except on colored buttons
	code = code
		.split("\n")
		.map((line) =>
			/bg-orange-[567]00(?!\/)|<Layers|View Projects/.test(line)
				? line
				: line.replace(/(?<![\w-])text-white(?![\w/-])/g, "text-[#30372F]"),
		)
		.join("\n");
	// 2. Palette
	for (const [from, to] of palette) {
		code = code.replace(
			new RegExp(`(?<![\\w-])${escape(from)}(?![\\w/-])`, "g"),
			to,
		);
	}
	// 3. Orange, including bg-, text-, border- and /opacity forms
	return code.replace(/orange-([567])00/g, (_, n) => `[${accent[n + "00"]}]`);
}

const getFiles = (dir) =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const file = path.join(dir, entry.name);
		if (entry.isDirectory()) return getFiles(file);
		return file.endsWith(".tsx") && entry.name !== "About.tsx" ? [file] : [];
	});

for (const file of [
	...new Set([...getFiles("src/components"), "src/App.tsx"]),
]) {
	let code = restyle(readFileSync(file, "utf8"));
	if (file.endsWith("App.tsx") && !code.includes("<About />")) {
		code = `import About from "@/components/About";\n${code}`.replace(
			"<Hero />",
			"<About />\n\t\t\t\t\t\t<Hero />",
		);
	}
	writeFileSync(file, code);
}

const cssPath = "src/index.css";
const css = readFileSync(cssPath, "utf8");
const marker = "/* SAGE CHARCOAL THEME */";

if (!css.includes(marker)) {
	// @import has to be at the top of the file, or the browser ignores it
	const font =
		"@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');\n";
	const theme = `
${marker}
html { scroll-behavior: smooth; scroll-padding-top: 90px; }
body { background: #F5F6F1; color: #30372F; font-family: 'DM Sans', sans-serif; }
h1, h2, h3, h4 { font-family: 'Plus Jakarta Sans', sans-serif; letter-spacing: -0.03em; }
::selection { background: #DDE4D5; }
a:focus-visible, button:focus-visible { outline: 2px solid #718163; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
`;
	writeFileSync(cssPath, font + css + theme);
}

console.log("Sage + Charcoal makeover completed!");
