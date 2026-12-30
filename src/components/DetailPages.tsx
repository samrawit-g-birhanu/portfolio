import { useState } from "react";
import {
	ArrowLeft,
	ArrowUpRight,
	ChevronLeft,
	ChevronRight,
	BookOpen,
} from "lucide-react";

import { portfolioData } from "@/data/portfolioData";
import { slugify } from "@/lib/slugs";
import { Markdown } from "@/lib/markdown";
import { withBase } from "@/lib/paths";

const navigate = (path: string) => {
	window.history.pushState({}, "", withBase(path));
	window.dispatchEvent(new PopStateEvent("popstate"));
};

function PageShell({ children }: { children: React.ReactNode }) {
	return (
		<main className="min-h-screen w-full overflow-x-clip bg-white text-[#252B25]">
			<header className="sticky top-0 z-40 border-b border-[#E6E9E1] bg-[#F8F9F6]/95 backdrop-blur-md">
				<div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
					<button
						onClick={() => navigate("/")}
						className="group flex items-center gap-2 text-sm font-medium text-[#626B5D] transition hover:text-[#263A2B]"
					>
						<ArrowLeft
							size={17}
							className="transition-transform group-hover:-translate-x-1"
						/>
						Portfolio
					</button>

					<button
						onClick={() => navigate("/blog")}
						className="text-sm font-semibold text-[#3F5941] transition hover:text-[#78916C]"
					>
						Journal
					</button>
				</div>
			</header>

			{children}

			<footer className="border-t border-[#E6E9E1]">
				<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-[#899184] sm:flex-row sm:px-8">
					<span>© {new Date().getFullYear()} All rights reserved.</span>
					<button
						onClick={() => navigate("/")}
						className="font-medium text-[#596A54] hover:text-[#263A2B]"
					>
						Back to portfolio
					</button>
				</div>
			</footer>
		</main>
	);
}

/* ----------------------------------
   PROJECT DETAIL
---------------------------------- */

export function ProjectDetail({ slug }: { slug: string }) {
	const project = portfolioData.projects.find(
		(item) => slugify(item.title) === slug,
	);

	const [activeImage, setActiveImage] = useState(0);

	if (!project) {
		return (
			<PageShell>
				<div className="mx-auto max-w-4xl px-5 py-24">Project not found.</div>
			</PageShell>
		);
	}

	const images = Array.from(
		new Set(
			[
				project.image,
				...(Array.isArray(project.images) ? project.images : []),
			].filter(
				(image): image is string =>
					typeof image === "string" && image.trim().length > 0,
			),
		),
	);

	const detail =
		typeof project.detail === "string" && project.detail.trim()
			? project.detail
			: project.description;

	const currentImageIndex = Math.min(
		activeImage,
		Math.max(images.length - 1, 0),
	);

	return (
		<PageShell>
			<article className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
				<div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#75856C]">
					<span>Portfolio</span>
					<span>/</span>
					<span>Projects</span>
				</div>

				<p className="text-xs font-bold uppercase tracking-[0.2em] text-[#71866A]">
					Project
				</p>

				<h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
					{project.title}
				</h1>

				<p className="mt-5 max-w-2xl text-lg leading-8 text-[#758071] sm:text-xl">
					{project.subtitle}
				</p>

				{project.link && project.link !== "#" && (
					<a
						href={project.link}
						target="_blank"
						rel="noreferrer"
						className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#354C36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263B2A]"
					>
						Visit project
						<ArrowUpRight size={16} />
					</a>
				)}

				{images.length > 0 && (
					<div className="mt-12">
						<div className="flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-[#E6E9E1] bg-white p-3 sm:min-h-[420px] sm:p-6">
							<img
								src={images[currentImageIndex]}
								alt={`${project.title} ${currentImageIndex + 1}`}
								className="max-h-[520px] max-w-full rounded-lg object-contain"
							/>
						</div>

						{images.length > 1 && (
							<>
								<div className="mt-5 flex items-center justify-between">
									<button
										type="button"
										onClick={() =>
											setActiveImage(
												(current) =>
													(current - 1 + images.length) % images.length,
											)
										}
										className="flex items-center gap-2 text-sm font-semibold text-[#52634E] hover:text-[#263B2A]"
									>
										<ChevronLeft size={18} />
										Previous
									</button>

									<span className="text-sm tabular-nums text-[#899184]">
										{currentImageIndex + 1} / {images.length}
									</span>

									<button
										type="button"
										onClick={() =>
											setActiveImage((current) => (current + 1) % images.length)
										}
										className="flex items-center gap-2 text-sm font-semibold text-[#52634E] hover:text-[#263B2A]"
									>
										Next
										<ChevronRight size={18} />
									</button>
								</div>

								<div className="mt-5 flex gap-3 overflow-x-auto pb-2">
									{images.map((image, index) => (
										<button
											type="button"
											key={`${image}-${index}`}
											onClick={() => setActiveImage(index)}
											className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
												currentImageIndex === index
													? "border-[#526D4D]"
													: "border-transparent opacity-60 hover:opacity-100"
											}`}
											aria-label={`View image ${index + 1}`}
										>
											<img
												src={image}
												alt=""
												className="h-full w-full object-cover"
											/>
										</button>
									))}
								</div>
							</>
						)}
					</div>
				)}

				<div className="mt-14 grid gap-12 md:grid-cols-[1fr_230px]">
					<div className="min-w-0">
						<h2 className="mb-5 text-2xl font-bold tracking-tight">
							About the project
						</h2>
						<div className="whitespace-pre-wrap break-words text-[16px] leading-[1.9] text-[#525C50] [overflow-wrap:anywhere]">
							{detail}
						</div>
					</div>

					<aside className="h-fit rounded-xl border border-[#E4E8DE] bg-white p-6">
						<h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#71866A]">
							Technologies
						</h2>

						<div className="mt-5 flex flex-wrap gap-2">
							{project.tags.map((tag) => (
								<span
									key={tag}
									className="rounded-md bg-[#F0F3EC] px-3 py-1.5 text-xs font-medium text-[#52634E]"
								>
									{tag}
								</span>
							))}
						</div>
					</aside>
				</div>
			</article>
		</PageShell>
	);
}

/* ----------------------------------
   PUBLICATION DETAIL
---------------------------------- */

export function PublicationDetail({ slug }: { slug: string }) {
	const publication = portfolioData.publications.find(
		(item) => slugify(item.title) === slug,
	);

	if (!publication) {
		return (
			<PageShell>
				<div className="mx-auto max-w-4xl px-5 py-24">
					Publication not found.
				</div>
			</PageShell>
		);
	}

	return (
		<PageShell>
			<article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
				<div className="mb-8 flex items-center gap-2 text-sm text-[#879181]">
					<span>Portfolio</span>
					<span>/</span>
					<span>Publications</span>
				</div>

				<p className="text-xs font-bold uppercase tracking-[0.2em] text-[#71866A]">
					{publication.type}
				</p>

				<h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
					{publication.title}
				</h1>

				<div className="mt-8 whitespace-pre-wrap break-words text-[17px] leading-[1.9] text-[#525C50] [overflow-wrap:anywhere]">
					{publication.detail || publication.description}
				</div>

				{publication.advisor && (
					<div className="mt-10 border-t border-[#E4E8DE] pt-6">
						<p className="text-xs font-bold uppercase tracking-wider text-[#879181]">
							Academic advisor
						</p>
						<p className="mt-2 text-sm font-medium text-[#465542]">
							{publication.advisor}
						</p>
					</div>
				)}

				{publication.link && (
					<a
						href={publication.link}
						target="_blank"
						rel="noreferrer"
						className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#354C36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263B2A]"
					>
						View publication
						<ArrowUpRight size={16} />
					</a>
				)}
			</article>
		</PageShell>
	);
}

/* ----------------------------------
   BLOG INDEX
---------------------------------- */

export function BlogIndex() {
	const posts = portfolioData.blogs.filter((post) => post.published);

	return (
		<PageShell>
			<section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
				<div className="max-w-2xl">
					<p className="text-xs font-bold uppercase tracking-[0.22em] text-[#71866A]">
						Thoughts, ideas & insights
					</p>

					<h1 className="mt-5 text-5xl font-bold tracking-tight sm:text-6xl">
						Journal<span className="text-[#819476]">.</span>
					</h1>

					<p className="mt-6 text-lg leading-8 text-[#778071]">
						A collection of thoughts, lessons, experiments, and ideas on
						technology, software development, and research.
					</p>
				</div>

				<div className="mt-14 border-t border-[#E4E8DE]">
					{posts.length === 0 ? (
						<p className="py-16 text-[#899184]">No published posts yet.</p>
					) : (
						<div className="grid gap-x-10 gap-y-12 pt-10 sm:grid-cols-2 lg:grid-cols-3">
							{posts.map((post) => (
								<button
									key={post.slug}
									onClick={() => navigate(`/blog/${post.slug}`)}
									className="group min-w-0 text-left"
								>
									{post.coverImage && (
										<div className="aspect-[16/10] overflow-hidden rounded-xl border border-[#E6E9E1] bg-[#EEF0EA]">
											<img
												src={post.coverImage}
												alt=""
												className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
											/>
										</div>
									)}

									<div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#899184]">
										<span>{post.publishedAt}</span>
										<span>·</span>
										<span>Article</span>
									</div>

									<h2 className="mt-3 break-words text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-[#68805F]">
										{post.title}
									</h2>

									<p className="mt-3 line-clamp-3 break-words text-sm leading-7 text-[#788173]">
										{post.excerpt}
									</p>

									<span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#52694C]">
										Read article
										<ArrowUpRight
											size={15}
											className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
										/>
									</span>
								</button>
							))}
						</div>
					)}
				</div>
			</section>
		</PageShell>
	);
}

/* ----------------------------------
   BLOG POST
---------------------------------- */

export function BlogPostPage({ slug }: { slug: string }) {
	const post = portfolioData.blogs.find(
		(item) => item.slug === slug && item.published,
	);

	if (!post) {
		return (
			<PageShell>
				<div className="mx-auto max-w-3xl px-5 py-24">Post not found.</div>
			</PageShell>
		);
	}

	return (
		<PageShell>
			<article className="w-full min-w-0 pb-20">
				{/* Article heading */}

				<header className="mx-auto w-full max-w-3xl min-w-0 px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
					<button
						onClick={() => navigate("/blog")}
						className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-[#7B8575] transition hover:text-[#354C36]"
					>
						<ArrowLeft size={16} />
						All articles
					</button>

					<div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#74876C]">
						<span>Journal</span>
						<span className="h-1 w-1 rounded-full bg-[#AAB5A1]" />
						<span>{post.publishedAt}</span>
					</div>

					<h1 className="mt-7 break-words text-4xl font-bold leading-[1.12] tracking-tight text-[#252B25] sm:text-5xl sm:leading-[1.1]">
						{post.title}
					</h1>

					{post.excerpt && (
						<p className="mt-7 break-words text-lg leading-[1.8] text-[#778071] sm:text-xl">
							{post.excerpt}
						</p>
					)}

					<div className="mt-9 flex items-center gap-2 border-t border-[#E6E9E1] pt-6 text-xs font-medium text-[#899184]">
						<BookOpen size={15} />
						<span>Article</span>
						<span className="mx-1">·</span>
						<span>Personal journal</span>
					</div>
				</header>

				{/* Cover image */}

				{post.coverImage && (
					<div className="mx-auto mb-12 w-full max-w-5xl px-5 sm:px-8">
						<div className="flex max-h-[520px] items-center justify-center overflow-hidden rounded-xl border border-[#E6E9E1] bg-[#EEF0EA] sm:rounded-2xl">
							<img
								src={post.coverImage}
								alt={post.title}
								className="max-h-[520px] max-w-full object-contain"
							/>
						</div>
					</div>
				)}

				{/* Article content */}

				<div className="mx-auto w-full max-w-3xl min-w-0 px-5 sm:px-8">
					<div className="min-w-0 break-words [overflow-wrap:anywhere]">
						{post.blocks.map((block, index) => {
							if (block.type === "image") {
								if (!block.url) return null;

								return (
									<figure key={index} className="my-12 min-w-0">
										<div className="flex max-h-[600px] items-center justify-center overflow-hidden rounded-xl border border-[#E6E9E1] bg-[#F0F2EC]">
											<img
												src={block.url}
												alt={block.caption || `Article image ${index + 1}`}
												loading="lazy"
												className="max-h-[600px] max-w-full object-contain"
											/>
										</div>

										{block.caption && (
											<figcaption className="mx-auto mt-4 max-w-xl text-center text-sm leading-6 text-[#899184]">
												{block.caption}
											</figcaption>
										)}
									</figure>
								);
							}

							return (
								<div key={index} className="min-w-0">
									<Markdown
										value={
											typeof block.content === "string" ? block.content : ""
										}
									/>
								</div>
							);
						})}
					</div>

					{/* End of article */}

					<div className="mt-16 border-t border-[#E4E8DE] pt-10">
						<p className="text-xs font-bold uppercase tracking-[0.18em] text-[#899184]">
							End of article
						</p>

						<h2 className="mt-3 text-2xl font-bold tracking-tight">
							Thanks for reading.
						</h2>

						<p className="mt-3 text-sm leading-7 text-[#788173]">
							Explore more articles and thoughts in the journal.
						</p>

						<button
							onClick={() => navigate("/blog")}
							className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#354C36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263B2A]"
						>
							<ArrowLeft size={16} />
							Back to journal
						</button>
					</div>
				</div>
			</article>
		</PageShell>
	);
}
