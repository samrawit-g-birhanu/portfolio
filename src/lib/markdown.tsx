import { ReactNode } from "react";

const inlinePatterns =
	/(\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|`[^`\n]+`|\[[^\]\n]+\]\([^\)\n]+\))/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
	const parts = text.split(inlinePatterns).filter(Boolean);
	let key = 0;

	return parts.map((part) => {
		const keyName = `${keyPrefix}-${key++}`;
		if (/^\*\*.+\*\*$/.test(part) || /^__.+__$/.test(part)) {
			return <strong key={keyName}>{part.slice(2, -2)}</strong>;
		}
		if (/^\*.+\*$/.test(part) || /^_.+_$/.test(part)) {
			return <em key={keyName}>{part.slice(1, -1)}</em>;
		}
		if (/^`.+`$/.test(part)) {
			return <code key={keyName} className="rounded bg-[#EDF0E8] px-1.5 py-0.5 font-mono text-[0.9em]">{part.slice(1, -1)}</code>;
		}
		const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
		if (link) {
			return <a key={keyName} href={link[2]} target="_blank" rel="noreferrer" className="underline decoration-[#71866A] underline-offset-4">{link[1]}</a>;
		}
		return part;
	});
}

export function Markdown({ value }: { value: string }) {
	const lines = (value || "").replace(/\r\n?/g, "\n").split("\n");
	const blocks: ReactNode[] = [];
	let index = 0;

	while (index < lines.length) {
		const line = lines[index];
		if (!line.trim()) {
			index++;
			continue;
		}

		if (line.startsWith("```")) {
			const language = line.slice(3).trim();
			const codeLines: string[] = [];
			index++;
			while (index < lines.length && !lines[index].startsWith("```")) {
				codeLines.push(lines[index]);
				index++;
			}
			if (index < lines.length) index++;
			blocks.push(
				<pre key={`code-${index}`} className="my-8 overflow-x-auto rounded-xl bg-[#30372F] p-5 text-sm leading-7 text-[#F5F6F1]">
					{language && <span className="mb-3 block text-xs uppercase tracking-wider text-[#C8D0C1]">{language}</span>}
					<code>{codeLines.join("\n")}</code>
				</pre>,
			);
			continue;
		}

		const heading = /^#{1,6}\s+(.+)$/.exec(line);
		if (heading) {
			const level = line.match(/^#+/)?.[0].length ?? 1;
			const text = heading[1];
			const className = level === 1
				? "mb-6 mt-12 text-4xl font-bold leading-tight"
				: level === 2
					? "mb-5 mt-10 text-3xl font-bold leading-tight"
					: "mb-4 mt-8 text-xl font-bold";
			blocks.push(level === 1
				? <h1 key={`h-${index}`} className={className}>{renderInline(text, `h-${index}`)}</h1>
				: level === 2
					? <h2 key={`h-${index}`} className={className}>{renderInline(text, `h-${index}`)}</h2>
					: <h3 key={`h-${index}`} className={className}>{renderInline(text, `h-${index}`)}</h3>);
			index++;
			continue;
		}

		if (/^>\s?/.test(line)) {
			const quote: string[] = [];
			while (index < lines.length && /^>\s?/.test(lines[index])) {
				quote.push(lines[index].replace(/^>\s?/, ""));
				index++;
			}
			blocks.push(<blockquote key={`q-${index}`} className="my-8 border-l-4 border-[#71866A] pl-5 italic text-[#5E685A]">{renderInline(quote.join("\n"), `q-${index}`)}</blockquote>);
			continue;
		}

		if (/^[-*]\s+/.test(line)) {
			const items: string[] = [];
			while (index < lines.length && /^[-*]\s+/.test(lines[index])) {
				items.push(lines[index].replace(/^[-*]\s+/, ""));
				index++;
			}
			blocks.push(<ul key={`ul-${index}`} className="my-7 list-disc space-y-2 pl-7">{items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, `li-${itemIndex}`)}</li>)}</ul>);
			continue;
		}

		if (/^\d+\.\s+/.test(line)) {
			const items: string[] = [];
			while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
				items.push(lines[index].replace(/^\d+\.\s+/, ""));
				index++;
			}
			blocks.push(<ol key={`ol-${index}`} className="my-7 list-decimal space-y-2 pl-7">{items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, `oli-${itemIndex}`)}</li>)}</ol>);
			continue;
		}

		if (/^---+$/.test(line.trim())) {
			blocks.push(<hr key={`hr-${index}`} className="my-10 border-[#DCE1D5]" />);
			index++;
			continue;
		}

		const paragraph: string[] = [line];
		index++;
		while (index < lines.length && lines[index].trim() && !/^#{1,6}\s/.test(lines[index]) && !/^[-*>]\s/.test(lines[index]) && !/^\d+\.\s/.test(lines[index]) && !lines[index].startsWith("```")) {
			paragraph.push(lines[index]);
			index++;
		}
		blocks.push(
			<p key={`p-${index}`} className="my-7 whitespace-pre-wrap break-words text-[16px] leading-[2] text-[#454D43] [overflow-wrap:anywhere] sm:text-[17px]">
				{renderInline(paragraph.join("\n"), `p-${index}`)}
			</p>,
		);
	}

	return <>{blocks}</>;
}

function htmlNodeToMarkdown(node: Node): string {
	if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
	if (!(node instanceof HTMLElement)) return "";

	const tag = node.tagName.toLowerCase();
	const children = Array.from(node.childNodes).map(htmlNodeToMarkdown).join("");
	if (tag === "br") return "\n";
	if (tag === "strong" || tag === "b") return `**${children}**`;
	if (tag === "em" || tag === "i") return `*${children}*`;
	if (tag === "h1") return `# ${children}\n\n`;
	if (tag === "h2") return `## ${children}\n\n`;
	if (tag === "h3") return `### ${children}\n\n`;
	if (tag === "p" || tag === "div") return `${children}\n\n`;
	if (tag === "li") return `- ${children}\n`;
	if (tag === "ul" || tag === "ol") return `${children}\n`;
	if (tag === "blockquote") return `${children.split("\n").filter(Boolean).map((line) => `> ${line}`).join("\n")}\n\n`;
	if (tag === "a") return `[${children}](${(node as HTMLAnchorElement).href})`;
	return children;
}

export function htmlToMarkdown(html: string) {
	const documentNode = new DOMParser().parseFromString(html, "text/html");
	return Array.from(documentNode.body.childNodes)
		.map(htmlNodeToMarkdown)
		.join("")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}
