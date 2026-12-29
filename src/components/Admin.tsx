import { ClipboardEvent, FormEvent, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { portfolioData } from "@/data/portfolioData";
import { htmlToMarkdown, Markdown } from "@/lib/markdown";

type RecordValue = Record<string, unknown>;
const isRecord = (value: unknown): value is RecordValue => typeof value === "object" && value !== null && !Array.isArray(value);
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));
const label = (key: string) => key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\b\w/g, (letter) => letter.toUpperCase());
const inputClass = "w-full rounded-lg border border-[#D5DCCB] bg-white px-3 py-2.5 text-sm text-[#30372F] outline-none focus:border-[#5F6F52] focus:ring-2 focus:ring-[#E2E7DC]";
const primaryButton = "rounded-lg bg-[#30372F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4F584C] disabled:opacity-50";
const secondaryButton = "rounded-lg border border-[#D5DCCB] bg-white px-3 py-2 text-sm font-medium text-[#4F584C] hover:bg-[#EBEEE5]";

async function uploadMedia(file: File) {
  const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "-");
  const path = `${Date.now()}-${safeName}`;
  const { error } = await supabase.storage.from("portfolio-media").upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  return supabase.storage.from("portfolio-media").getPublicUrl(path).data.publicUrl;
}

function MediaField({ value, onChange, labelText = "Image" }: { value: string; onChange: (value: string) => void; labelText?: string }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[#4F584C]">{labelText}</label>
      {value && (
        <div className="flex h-64 w-full items-center justify-center overflow-hidden rounded-lg border border-[#D5DCCB] bg-[#F7F8F4] p-2">
          <img src={value} alt="" className="max-h-full max-w-full object-contain" />
        </div>
      )}
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder="https://… or Supabase public URL" className={inputClass} />
      <input type="file" accept="image/*" className="block w-full text-sm text-[#636B5E]" onChange={async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setUploading(true); setError("");
        try { onChange(await uploadMedia(file)); } catch (uploadError) { setError(uploadError instanceof Error ? uploadError.message : "Upload failed"); }
        setUploading(false);
      }} />
      {uploading && <p className="text-xs text-[#636B5E]">Uploading…</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

function PrimitiveEditor({ name, value, onChange }: { name: string; value: unknown; onChange: (value: unknown) => void }) {
  const text = String(value ?? "");
  const long = text.length > 80 || /description|detail|tagline|summary|bio|excerpt|content/i.test(name);
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[#4F584C]">{label(name)}</span>
      {typeof value === "boolean" ? (
        <input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-[#5F6F52]" />
      ) : long ? (
        <textarea rows={5} value={text} onChange={(event) => onChange(event.target.value)} className={inputClass} />
      ) : (
        <input type={typeof value === "number" ? "number" : "text"} value={text} onChange={(event) => onChange(typeof value === "number" ? Number(event.target.value) : event.target.value)} className={inputClass} />
      )}
    </label>
  );
}

function MarkdownEditor({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [mode, setMode] = useState<"write" | "preview">("write");

  const insert = (before: string, after = "", placeholder = "text") => {
    const textarea = document.querySelector<HTMLTextAreaElement>("[data-blog-markdown-editor='true']");
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.slice(start, end) || placeholder;
    const next = `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`;
    onChange(next);
    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  };

  const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const html = event.clipboardData.getData("text/html");
    if (!html) return;
    event.preventDefault();
    const markdown = htmlToMarkdown(html);
    const textarea = event.currentTarget;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    onChange(`${value.slice(0, start)}${markdown}${value.slice(end)}`);
  };

  const tools = [
    { label: "H1", action: () => insert("# ", "", "Heading") },
    { label: "H2", action: () => insert("## ", "", "Heading") },
    { label: "Bold", action: () => insert("**", "**", "bold text") },
    { label: "Italic", action: () => insert("*", "*", "italic text") },
    { label: "Quote", action: () => insert("> ", "", "quote") },
    { label: "List", action: () => insert("- ", "", "list item") },
    { label: "Link", action: () => insert("[", "](https://example.com)", "link text") },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-[#C9D0C1] bg-white">
      <div className="flex flex-wrap items-center gap-1 border-b border-[#D5DCCB] bg-[#F7F8F4] p-2">
        {tools.map((tool) => (
          <button key={tool.label} type="button" onClick={tool.action} className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#52634E] hover:bg-white">
            {tool.label}
          </button>
        ))}
        <div className="ml-auto flex rounded-md bg-[#ECEFE7] p-1">
          <button type="button" onClick={() => setMode("write")} className={`rounded px-3 py-1 text-xs font-semibold ${mode === "write" ? "bg-white text-[#30372F]" : "text-[#697365]"}`}>Write</button>
          <button type="button" onClick={() => setMode("preview")} className={`rounded px-3 py-1 text-xs font-semibold ${mode === "preview" ? "bg-white text-[#30372F]" : "text-[#697365]"}`}>Preview</button>
        </div>
      </div>
      {mode === "write" ? (
        <textarea
          data-blog-markdown-editor="true"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onPaste={handlePaste}
          spellCheck
          className="block min-h-[520px] w-full resize-y border-0 px-5 py-5 text-base leading-8 text-[#30372F] outline-none sm:min-h-[620px]"
          placeholder={"Write freely… Markdown is supported.\n\n# Heading\n**Bold** and *italic* text are supported."}
        />
      ) : (
        <div className="min-h-[520px] px-5 py-5 sm:min-h-[620px] sm:px-8">
          {value ? <Markdown value={value} /> : <p className="text-sm text-[#899184]">Nothing to preview yet.</p>}
        </div>
      )}
    </div>
  );
}

function GenericEditor({ value, onChange, name = "" }: { value: unknown; onChange: (value: unknown) => void; name?: string }) {
  if (Array.isArray(value)) {
    return (
      <div className="space-y-3">
        {value.map((item, index) => (
          <div key={index} className="rounded-xl border border-[#D5DCCB] bg-[#FCFCFA] p-4">
            <div className="mb-3 flex items-center justify-between"><span className="text-sm font-semibold">{label(name)} {index + 1}</span><button type="button" className="text-sm font-medium text-red-600" onClick={() => onChange(value.filter((_, i) => i !== index))}>Remove</button></div>
            {isRecord(item) ? <GenericEditor value={item} onChange={(next) => onChange(value.map((old, i) => i === index ? next : old))} /> : <PrimitiveEditor name={`${name}-${index}`} value={item} onChange={(next) => onChange(value.map((old, i) => i === index ? next : old))} />}
          </div>
        ))}
        <button type="button" className={secondaryButton} onClick={() => onChange([...value, isRecord(value[0]) ? Object.fromEntries(Object.keys(value[0]).map((key) => [key, typeof (value[0] as RecordValue)[key] === "number" ? 0 : typeof (value[0] as RecordValue)[key] === "boolean" ? false : ""])) : isRecord(value[0]) ? {} : ""])}>+ Add {label(name).toLowerCase()}</button>
      </div>
    );
  }
  if (isRecord(value)) {
    return <div className="grid gap-5 md:grid-cols-2">{Object.entries(value).map(([key, field]) => <div key={key} className={isRecord(field) || Array.isArray(field) || /description|detail|tagline|summary|bio|excerpt|content/i.test(key) ? "md:col-span-2" : ""}><GenericEditor name={key} value={field} onChange={(next) => onChange({ ...value, [key]: next })} /></div>)}</div>;
  }
  return <PrimitiveEditor name={name} value={value} onChange={onChange} />;
}

function ImageListEditor({ values, onChange }: { values: string[]; onChange: (value: string[]) => void }) {
  return (
    <div className="space-y-4">
      {values.map((value, index) => (
        <div key={`${value}-${index}`} className="rounded-xl border border-[#D5DCCB] p-4">
          <MediaField value={value} onChange={(next) => onChange(values.map((old, i) => i === index ? next : old))} labelText={`Image ${index + 1}`} />
          <button type="button" onClick={() => onChange(values.filter((_, i) => i !== index))} className="mt-3 text-sm font-medium text-red-600">Remove image</button>
        </div>
      ))}
      <button type="button" className={secondaryButton} onClick={() => onChange([...values, ""])}>+ Add image</button>
    </div>
  );
}

function ProjectsEditor({ value, onChange }: { value: RecordValue[]; onChange: (value: RecordValue[]) => void }) {
  const [open, setOpen] = useState<number | null>(0);
  const update = (index: number, key: string, next: unknown) => onChange(value.map((item, i) => i === index ? { ...item, [key]: next } : item));
  return (
    <div className="space-y-4">{value.map((project, index) => (
      <section key={index} className="rounded-xl border border-[#D5DCCB] bg-white">
        <button type="button" onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold">{String(project.title || `Project ${index + 1}`)}<span>{open === index ? "−" : "+"}</span></button>
        {open === index && <div className="grid gap-5 border-t border-[#D5DCCB] p-5 md:grid-cols-2">
          <PrimitiveEditor name="title" value={project.title ?? ""} onChange={(next) => update(index, "title", next)} />
          <PrimitiveEditor name="subtitle" value={project.subtitle ?? ""} onChange={(next) => update(index, "subtitle", next)} />
          <div className="md:col-span-2"><PrimitiveEditor name="description" value={project.description ?? ""} onChange={(next) => update(index, "description", next)} /></div>
          <div className="md:col-span-2"><PrimitiveEditor name="detail" value={project.detail ?? ""} onChange={(next) => update(index, "detail", next)} /></div>
          <MediaField value={String(project.image ?? "")} onChange={(next) => update(index, "image", next)} labelText="Cover image" />
          <div><PrimitiveEditor name="link" value={project.link ?? ""} onChange={(next) => update(index, "link", next)} /><p className="mt-2 text-xs text-[#636B5E]">External project URL (optional).</p></div>
          <div className="md:col-span-2"><GenericEditor name="tags" value={project.tags ?? []} onChange={(next) => update(index, "tags", next)} /></div>
          <div className="md:col-span-2"><ImageListEditor values={(project.images as string[] | undefined) ?? []} onChange={(next) => update(index, "images", next)} /></div>
          <button type="button" className="w-fit text-sm font-medium text-red-600" onClick={() => onChange(value.filter((_, i) => i !== index))}>Remove project</button>
        </div>}
      </section>
    ))}<button type="button" className={secondaryButton} onClick={() => { onChange([...value, { title: "", subtitle: "", description: "", detail: "", image: "", images: [], link: "", tags: [] }]); setOpen(value.length); }}>+ Add project</button></div>
  );
}

function PublicationsEditor({ value, onChange }: { value: RecordValue[]; onChange: (value: RecordValue[]) => void }) {
  const [open, setOpen] = useState<number | null>(0);
  const update = (index: number, key: string, next: unknown) => onChange(value.map((item, i) => i === index ? { ...item, [key]: next } : item));
  return <div className="space-y-4">{value.map((pub, index) => <section key={index} className="rounded-xl border border-[#D5DCCB] bg-white">
    <button type="button" onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold">{String(pub.title || `Publication ${index + 1}`)}<span>{open === index ? "−" : "+"}</span></button>
    {open === index && <div className="grid gap-5 border-t border-[#D5DCCB] p-5 md:grid-cols-2">
      <div className="md:col-span-2"><PrimitiveEditor name="title" value={pub.title ?? ""} onChange={(next) => update(index, "title", next)} /></div>
      <PrimitiveEditor name="status" value={pub.status ?? "in-progress"} onChange={(next) => update(index, "status", next)} />
      <PrimitiveEditor name="type" value={pub.type ?? ""} onChange={(next) => update(index, "type", next)} />
      <div className="md:col-span-2"><PrimitiveEditor name="description" value={pub.description ?? ""} onChange={(next) => update(index, "description", next)} /></div>
      <div className="md:col-span-2"><PrimitiveEditor name="detail" value={pub.detail ?? ""} onChange={(next) => update(index, "detail", next)} /></div>
      <PrimitiveEditor name="advisor" value={pub.advisor ?? ""} onChange={(next) => update(index, "advisor", next)} />
      <PrimitiveEditor name="link" value={pub.link ?? ""} onChange={(next) => update(index, "link", next)} />
      <button type="button" className="w-fit text-sm font-medium text-red-600" onClick={() => onChange(value.filter((_, i) => i !== index))}>Remove publication</button>
    </div>}
  </section>)}<button type="button" className={secondaryButton} onClick={() => { onChange([...value, { title: "", status: "in-progress", type: "", description: "", detail: "", advisor: "", link: "" }]); setOpen(value.length); }}>+ Add publication</button></div>;
}

function BlogsEditor({ value, onChange }: { value: RecordValue[]; onChange: (value: RecordValue[]) => void }) {
  const [open, setOpen] = useState<number | null>(0);
  const update = (index: number, key: string, next: unknown) => onChange(value.map((item, i) => i === index ? { ...item, [key]: next } : item));
  return <div className="space-y-4">{value.map((post, index) => {
    const blocks = (post.blocks as RecordValue[] | undefined) ?? [];
    return <section key={index} className="rounded-xl border border-[#D5DCCB] bg-white">
      <button type="button" onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold">{String(post.title || `Blog post ${index + 1}`)}<span>{open === index ? "−" : "+"}</span></button>
      {open === index && <div className="space-y-5 border-t border-[#D5DCCB] p-5">
        <PrimitiveEditor name="title" value={post.title ?? ""} onChange={(next) => update(index, "title", next)} />
        <PrimitiveEditor name="slug" value={post.slug ?? ""} onChange={(next) => update(index, "slug", next)} />
        <PrimitiveEditor name="excerpt" value={post.excerpt ?? ""} onChange={(next) => update(index, "excerpt", next)} />
        <div className="grid gap-5 md:grid-cols-2"><PrimitiveEditor name="publishedAt" value={post.publishedAt ?? ""} onChange={(next) => update(index, "publishedAt", next)} /><label className="flex items-center gap-3 text-sm font-medium text-[#4F584C]"><input type="checkbox" checked={Boolean(post.published)} onChange={(event) => update(index, "published", event.target.checked)} className="h-4 w-4 accent-[#5F6F52]" />Published</label></div>
        <MediaField value={String(post.coverImage ?? "")} onChange={(next) => update(index, "coverImage", next)} labelText="Cover image" />
        <div className="space-y-4"><h3 className="font-semibold">Post content</h3>{blocks.map((block, blockIndex) => <div key={blockIndex} className="rounded-xl border border-[#D5DCCB] p-4">
          <div className="mb-3 flex gap-2"><button type="button" className={block.type === "text" ? primaryButton : secondaryButton} onClick={() => update(index, "blocks", blocks.map((b, i) => i === blockIndex ? { ...b, type: "text" } : b))}>Text</button><button type="button" className={block.type === "image" ? primaryButton : secondaryButton} onClick={() => update(index, "blocks", blocks.map((b, i) => i === blockIndex ? { ...b, type: "image" } : b))}>Image</button><button type="button" className="ml-auto text-sm text-red-600" onClick={() => update(index, "blocks", blocks.filter((_, i) => i !== blockIndex))}>Remove</button></div>
          {block.type === "image" ? <><MediaField value={String(block.url ?? "")} onChange={(next) => update(index, "blocks", blocks.map((b, i) => i === blockIndex ? { ...b, url: next } : b))} /><PrimitiveEditor name="caption" value={block.caption ?? ""} onChange={(next) => update(index, "blocks", blocks.map((b, i) => i === blockIndex ? { ...b, caption: next } : b))} /></> : <MarkdownEditor value={String(block.content ?? "")} onChange={(next) => update(index, "blocks", blocks.map((b, i) => i === blockIndex ? { ...b, content: next } : b))} />}
        </div>)}<div className="flex gap-2"><button type="button" className={secondaryButton} onClick={() => update(index, "blocks", [...blocks, { type: "text", content: "" }])}>+ Text block</button><button type="button" className={secondaryButton} onClick={() => update(index, "blocks", [...blocks, { type: "image", url: "", caption: "" }])}>+ Image block</button></div></div>
        <button type="button" className="text-sm font-medium text-red-600" onClick={() => onChange(value.filter((_, i) => i !== index))}>Remove post</button>
      </div>}
    </section>;
  })}<button type="button" className={secondaryButton} onClick={() => { onChange([...value, { title: "", slug: "", excerpt: "", published: false, publishedAt: "", coverImage: "", blocks: [] }]); setOpen(value.length); }}>+ Add blog post</button></div>;
}

const groups = [
  { title: "Identity", keys: ["name", "title", "tagline", "location", "profileImage", "resumeUrl"] },
  { title: "Hero", keys: ["heroTitle", "heroSubtitle", "heroDescription", "stats", "socialLinks", "emails"] },
  { title: "Navigation", keys: ["navLinks"] },
  { title: "Projects", keys: ["projects"] },
  { title: "Experience", keys: ["experience", "otherExperience"] },
  { title: "Education", keys: ["education"] },
  { title: "Publications", keys: ["publications"] },
  { title: "Skills", keys: ["skills", "skillsInitialCount"] },
  { title: "Blog", keys: ["blogs"] },
  { title: "Contact & Footer", keys: ["contactSubjects", "footerYear", "footerLocation"] },
];

export default function Admin() {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [content, setContent] = useState<RecordValue | null>(null); const [savedJson, setSavedJson] = useState("");
  const [active, setActive] = useState("Identity"); const [status, setStatus] = useState<{ text: string; error: boolean } | null>(null);
  const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(false); const [attempt, setAttempt] = useState(0);
  const dirty = content !== null && JSON.stringify(content) !== savedJson;

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSessionEmail(data.session?.user.email ?? null); setLoading(false); });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setSessionEmail(session?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    setContent(null); setStatus(null); if (!sessionEmail) return;
    supabase.from("portfolio_content").select("content").eq("id", "main").maybeSingle().then(({ data, error }) => {
      if (error) { setStatus({ text: error.message, error: true }); return; }
      const stored = isRecord(data?.content) ? data.content : null;
      const next = { ...(clone(portfolioData) as RecordValue), ...(stored ?? {}) } as RecordValue;
      if (!Array.isArray(next.blogs)) next.blogs = [];
      setContent(next); setSavedJson(stored ? JSON.stringify(next) : "");
    });
  }, [sessionEmail, attempt]);

  const signIn = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setStatus(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setStatus({ text: error.message, error: true }); else setPassword("");
  };
  const signOut = async () => { if (dirty && !window.confirm("You have unsaved changes. Sign out anyway?")) return; await supabase.auth.signOut(); };
  const save = async () => {
    if (!content) return;
    setBusy(true); setStatus(null);
    const snapshot = JSON.stringify(content);
    const { error } = await supabase.from("portfolio_content").upsert({ id: "main", content, updated_at: new Date().toISOString() });
    setBusy(false);
    if (error) { setStatus({ text: error.message, error: true }); return; }
    setSavedJson(snapshot); setStatus({ text: "Portfolio saved.", error: false });
  };

  const screen = "flex min-h-screen items-center justify-center bg-[#F5F6F1] p-6 text-[#30372F]";
  if (loading) return <main className={screen}>Loading…</main>;
  if (!sessionEmail) return (
    <main className={screen}>
      <form onSubmit={signIn} className="w-full max-w-sm rounded-xl border border-[#D5DCCB] bg-white p-8">
        <h1 className="mb-1 text-2xl font-bold">Portfolio admin</h1><p className="mb-6 text-sm text-[#636B5E]">Sign in to edit your portfolio.</p>
        <label className="mb-1 block text-sm font-medium" htmlFor="email">Email</label>
        <input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={`${inputClass} mb-4`} />
        <label className="mb-1 block text-sm font-medium" htmlFor="password">Password</label>
        <input id="password" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className={`${inputClass} mb-5`} />
        <button disabled={busy} className={`${primaryButton} w-full`}>{busy ? "Signing in…" : "Sign in"}</button>
        {status && <p role="alert" className="mt-4 text-sm text-red-600">{status.text}</p>}
      </form>
    </main>
  );
  if (!content) return <main className={screen}>{status ? <div className="text-center"><p className="mb-4 text-red-600">{status.text}</p><button className={primaryButton} onClick={() => setAttempt(attempt + 1)}>Try again</button></div> : "Loading your portfolio…"}</main>;

  const updateKey = (key: string, value: unknown) => setContent({ ...content, [key]: value });
  const group = groups.find((item) => item.title === active) ?? groups[0];
  return (
    <div className="min-h-screen bg-[#F5F6F1] text-[#30372F] md:flex">
      <aside className="border-b border-[#D5DCCB] bg-white md:sticky md:top-0 md:h-screen md:w-64 md:flex-shrink-0 md:border-b-0 md:border-r">
        <p className="px-5 py-5 text-lg font-bold">Portfolio admin</p>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-y-auto">
          {groups.map((item) => <button type="button" key={item.title} onClick={() => setActive(item.title)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-medium ${active === item.title ? "bg-[#EBEEE5] text-[#30372F]" : "text-[#636B5E] hover:bg-[#F5F6F1]"}`}>{item.title}</button>)}
        </nav>
        <div className="hidden border-t border-[#D5DCCB] p-4 md:block"><p className="mb-2 truncate text-xs text-[#636B5E]">{sessionEmail}</p><button onClick={signOut} className={`${secondaryButton} w-full`}>Sign out</button></div>
      </aside>
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#D5DCCB] bg-white px-5 py-3">
          <div><h1 className="text-xl font-bold">{active}</h1><p role="status" className={`text-xs ${status?.error ? "text-red-600" : "text-[#636B5E]"}`}>{status?.text ?? (dirty ? "Unsaved changes" : "All changes saved")}</p></div>
          <div className="flex gap-2"><button onClick={signOut} className={`${secondaryButton} md:hidden`}>Sign out</button><button onClick={save} disabled={!dirty || busy} className={primaryButton}>{busy ? "Saving…" : "Save changes"}</button></div>
        </header>
        <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
          {group.keys.map((key) => (
            <section key={key} className="rounded-xl border border-[#D5DCCB] bg-white p-5 sm:p-6">
              {key !== "projects" && key !== "publications" && key !== "blogs" && <h2 className="mb-5 text-lg font-bold">{label(key)}</h2>}
              {key === "projects" ? <ProjectsEditor value={(content[key] as RecordValue[]) ?? []} onChange={(next) => updateKey(key, next)} /> :
               key === "publications" ? <PublicationsEditor value={(content[key] as RecordValue[]) ?? []} onChange={(next) => updateKey(key, next)} /> :
               key === "blogs" ? <BlogsEditor value={(content[key] as RecordValue[]) ?? []} onChange={(next) => updateKey(key, next)} /> :
               <GenericEditor name={key} value={content[key]} onChange={(next) => updateKey(key, next)} />}
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
