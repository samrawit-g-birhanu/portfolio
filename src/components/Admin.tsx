import { FormEvent, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { portfolioData } from "@/data/portfolioData";

type DataRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is DataRecord =>
	typeof value === "object" && value !== null && !Array.isArray(value);

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));

const label = (key: string) =>
	key
		.replace(/([a-z])([A-Z])/g, "$1 $2")
		.replace(/\b\w/g, (letter) => letter.toUpperCase());

const blankFrom = (template: unknown): unknown => {
	if (Array.isArray(template)) return [];
	if (typeof template === "number") return 0;
	if (typeof template === "boolean") return false;
	if (isRecord(template)) {
		return Object.fromEntries(
			Object.entries(template).map(([k, v]) => [k, blankFrom(v)]),
		);
	}
	return "";
};

const inputClass =
	"w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200";
const primaryButton =
	"rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50";
const secondaryButton =
	"rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40";

interface EditorProps {
	name: string;
	value: unknown;
	template?: unknown;
	onChange: (value: unknown) => void;
}

function FieldEditor({ name, value, template, onChange }: EditorProps) {
	if (Array.isArray(value)) {
		return (
			<ListEditor
				name={name}
				value={value}
				template={template}
				onChange={onChange}
			/>
		);
	}

	if (isRecord(value)) {
		return (
			<div className="grid gap-5 md:grid-cols-2">
				{Object.entries(value).map(([key, field]) => {
					const wide =
						typeof field === "object" ||
						/description|tagline|summary|highlight|bio|about/i.test(key);
					return (
						<div key={key} className={wide ? "md:col-span-2" : ""}>
							<FieldEditor
								name={key}
								value={field}
								template={isRecord(template) ? template[key] : undefined}
								onChange={(next) => onChange({ ...value, [key]: next })}
							/>
						</div>
					);
				})}
			</div>
		);
	}

	if (typeof value === "boolean") {
		return (
			<label className="flex items-center gap-3 text-sm font-medium text-slate-700">
				<input
					type="checkbox"
					checked={value}
					onChange={(e) => onChange(e.target.checked)}
					className="h-4 w-4 accent-orange-600"
				/>
				{label(name)}
			</label>
		);
	}

	const isNumber = typeof value === "number";
	const text = String(value ?? "");
	const isLong =
		/description|tagline|summary|highlight|bio|about/i.test(name) ||
		text.length > 80;

	return (
		<label className="block">
			<span className="mb-1.5 block text-sm font-medium text-slate-700">
				{label(name)}
			</span>
			{isLong ? (
				<textarea
					rows={4}
					value={text}
					onChange={(e) => onChange(e.target.value)}
					className={inputClass}
				/>
			) : (
				<input
					type={isNumber ? "number" : "text"}
					value={text}
					onChange={(e) =>
						onChange(isNumber ? Number(e.target.value) : e.target.value)
					}
					className={inputClass}
				/>
			)}
		</label>
	);
}

function ListEditor({
	name,
	value,
	template,
	onChange,
}: EditorProps & { value: unknown[] }) {
	const [openIndex, setOpenIndex] = useState<number | null>(null);
	const itemTemplate =
		Array.isArray(template) && template.length > 0 ? template[0] : value[0];

	const title = (item: DataRecord, index: number) => {
		const found =
			item.title ?? item.name ?? item.company ?? item.school ?? item.label;
		return typeof found === "string" && found
			? found
			: `Untitled item ${index + 1}`;
	};

	const add = () => {
		onChange([...value, blankFrom(itemTemplate)]);
		setOpenIndex(value.length);
	};

	const remove = (index: number) => {
		if (!window.confirm("Remove this item?")) return;
		onChange(value.filter((_, i) => i !== index));
		setOpenIndex(null);
	};

	const move = (index: number, step: number) => {
		const next = [...value];
		[next[index], next[index + step]] = [next[index + step], next[index]];
		onChange(next);
		setOpenIndex(null);
	};

	const update = (index: number, item: unknown) =>
		onChange(value.map((old, i) => (i === index ? item : old)));

	return (
		<div className="space-y-3">
			<div className="flex items-center justify-between">
				<h3 className="text-sm font-semibold text-slate-700">
					{label(name)}{" "}
					<span className="font-normal text-slate-400">({value.length})</span>
				</h3>
				<button type="button" onClick={add} className={secondaryButton}>
					+ Add item
				</button>
			</div>

			{value.length === 0 && (
				<p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
					Nothing here yet. Use “Add item” to create the first one.
				</p>
			)}

			{value.map((item, index) => (
				<div
					key={index}
					className="rounded-lg border border-slate-200 bg-white"
				>
					<div className="flex items-center gap-2 p-2">
						{isRecord(item) ? (
							<button
								type="button"
								aria-expanded={openIndex === index}
								onClick={() => setOpenIndex(openIndex === index ? null : index)}
								className="min-w-0 flex-1 truncate px-2 py-1 text-left text-sm font-medium text-slate-900"
							>
								<span className="mr-2 text-slate-400">
									{openIndex === index ? "▾" : "▸"}
								</span>
								{title(item, index)}
							</button>
						) : (
							<input
								aria-label={`${label(name)} ${index + 1}`}
								value={String(item)}
								onChange={(e) =>
									update(
										index,
										typeof item === "number"
											? Number(e.target.value)
											: e.target.value,
									)
								}
								className={`${inputClass} min-w-0 flex-1`}
							/>
						)}
						<button
							type="button"
							aria-label="Move up"
							disabled={index === 0}
							onClick={() => move(index, -1)}
							className={secondaryButton}
						>
							↑
						</button>
						<button
							type="button"
							aria-label="Move down"
							disabled={index === value.length - 1}
							onClick={() => move(index, 1)}
							className={secondaryButton}
						>
							↓
						</button>
						<button
							type="button"
							onClick={() => remove(index)}
							className="px-2 text-sm font-medium text-red-600 hover:text-red-700"
						>
							Remove
						</button>
					</div>
					{isRecord(item) && openIndex === index && (
						<div className="border-t border-slate-200 bg-slate-50 p-4">
							<FieldEditor
								name={name}
								value={item}
								template={itemTemplate}
								onChange={(next) => update(index, next)}
							/>
						</div>
					)}
				</div>
			))}
		</div>
	);
}

export default function Admin() {
	const [sessionEmail, setSessionEmail] = useState<string | null>(null);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [content, setContent] = useState<DataRecord | null>(null);
	const [savedJson, setSavedJson] = useState("");
	const [active, setActive] = useState("");
	const [status, setStatus] = useState<{ text: string; error: boolean } | null>(
		null,
	);
	const [loading, setLoading] = useState(true);
	const [busy, setBusy] = useState(false);
	const [attempt, setAttempt] = useState(0);

	const dirty = content !== null && JSON.stringify(content) !== savedJson;

	useEffect(() => {
		supabase.auth.getSession().then(({ data }) => {
			setSessionEmail(data.session?.user.email ?? null);
			setLoading(false);
		});
		const { data } = supabase.auth.onAuthStateChange((_event, session) => {
			setSessionEmail(session?.user.email ?? null);
		});
		return () => data.subscription.unsubscribe();
	}, []);

	useEffect(() => {
		setContent(null);
		setStatus(null);
		if (!sessionEmail) return;

		supabase
			.from("portfolio_content")
			.select("content")
			.eq("id", "main")
			.maybeSingle()
			.then(({ data, error }) => {
				// Never fall back to defaults on an error: saving would overwrite your real content.
				if (error) {
					setStatus({ text: error.message, error: true });
					return;
				}
				const stored = isRecord(data?.content) ? data.content : null;
				const next = clone((stored ?? portfolioData) as DataRecord);
				setContent(next);
				setSavedJson(stored ? JSON.stringify(next) : "");
				setActive(Object.keys(next)[0] ?? "");
			});
	}, [sessionEmail, attempt]);

	useEffect(() => {
		if (!dirty) return;
		const warn = (e: BeforeUnloadEvent) => {
			e.preventDefault();
			e.returnValue = "";
		};
		window.addEventListener("beforeunload", warn);
		return () => window.removeEventListener("beforeunload", warn);
	}, [dirty]);

	const signIn = async (event: FormEvent) => {
		event.preventDefault();
		setStatus(null);
		setBusy(true);
		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});
		setBusy(false);
		if (error) setStatus({ text: error.message, error: true });
		else setPassword("");
	};

	const signOut = async () => {
		if (dirty && !window.confirm("You have unsaved changes. Sign out anyway?"))
			return;
		await supabase.auth.signOut();
	};

	const save = async () => {
		if (!content) return;
		const snapshot = JSON.stringify(content);
		setBusy(true);
		setStatus(null);
		const { error } = await supabase
			.from("portfolio_content")
			.upsert({ id: "main", content, updated_at: new Date().toISOString() });
		setBusy(false);
		if (error) {
			setStatus({ text: error.message, error: true });
			return;
		}
		setSavedJson(snapshot);
		setStatus({ text: "Portfolio saved.", error: false });
	};

	const screen =
		"flex min-h-screen items-center justify-center bg-slate-100 p-6 text-slate-900";

	if (loading) return <main className={screen}>Loading…</main>;

	if (!sessionEmail) {
		return (
			<main className={screen}>
				<form
					onSubmit={signIn}
					className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8"
				>
					<h1 className="mb-1 text-2xl font-bold">Portfolio admin</h1>
					<p className="mb-6 text-sm text-slate-500">
						Sign in to edit your portfolio.
					</p>
					<label htmlFor="email" className="mb-1 block text-sm font-medium">
						Email
					</label>
					<input
						id="email"
						type="email"
						autoComplete="email"
						required
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className={`${inputClass} mb-4`}
					/>
					<label htmlFor="password" className="mb-1 block text-sm font-medium">
						Password
					</label>
					<input
						id="password"
						type="password"
						autoComplete="current-password"
						required
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className={`${inputClass} mb-5`}
					/>
					<button
						type="submit"
						disabled={busy}
						className={`${primaryButton} w-full`}
					>
						{busy ? "Signing in…" : "Sign in"}
					</button>
					{status && (
						<p role="alert" className="mt-4 text-sm text-red-600">
							{status.text}
						</p>
					)}
				</form>
			</main>
		);
	}

	if (!content) {
		return (
			<main className={screen}>
				{status ? (
					<div className="max-w-md text-center">
						<p role="alert" className="mb-4 text-red-600">
							Couldn’t load your portfolio: {status.text}
						</p>
						<button
							onClick={() => setAttempt(attempt + 1)}
							className={primaryButton}
						>
							Try again
						</button>
						<button onClick={signOut} className={`${secondaryButton} ml-2`}>
							Sign out
						</button>
					</div>
				) : (
					"Loading your portfolio…"
				)}
			</main>
		);
	}

	const defaults = portfolioData as unknown as DataRecord;

	return (
		<div className="min-h-screen bg-slate-100 text-slate-900 md:flex">
			<aside className="border-b border-slate-200 bg-white md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:border-b-0 md:border-r">
				<p className="px-5 py-4 text-lg font-bold">Portfolio admin</p>
				<nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:overflow-y-auto">
					{Object.keys(content).map((key) => (
						<button
							key={key}
							onClick={() => setActive(key)}
							aria-current={active === key ? "page" : undefined}
							className={`whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-medium ${
								active === key
									? "bg-orange-50 text-orange-700"
									: "text-slate-600 hover:bg-slate-100"
							}`}
						>
							{label(key)}
						</button>
					))}
				</nav>
				<div className="hidden border-t border-slate-200 p-4 md:block">
					<p className="mb-2 truncate text-xs text-slate-500">{sessionEmail}</p>
					<button onClick={signOut} className={`${secondaryButton} w-full`}>
						Sign out
					</button>
				</div>
			</aside>

			<main className="min-w-0 flex-1">
				<header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3">
					<div>
						<h1 className="text-xl font-bold">{label(active)}</h1>
						<p
							role="status"
							className={`text-xs ${status?.error ? "text-red-600" : "text-slate-500"}`}
						>
							{status?.error
								? status.text
								: dirty
									? "Unsaved changes"
									: "All changes saved"}
						</p>
					</div>
					<div className="flex gap-2">
						<button
							onClick={signOut}
							className={`${secondaryButton} md:hidden`}
						>
							Sign out
						</button>
						<button
							onClick={save}
							disabled={!dirty || busy}
							className={primaryButton}
						>
							{busy ? "Saving…" : "Save changes"}
						</button>
					</div>
				</header>

				<div className="mx-auto max-w-4xl p-4 sm:p-6">
					<section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
						<FieldEditor
							key={active}
							name={active}
							value={content[active]}
							template={defaults[active]}
							onChange={(next) => setContent({ ...content, [active]: next })}
						/>
					</section>
				</div>
			</main>
		</div>
	);
}
