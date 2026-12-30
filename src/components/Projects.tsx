import { ArrowUpRight } from "lucide-react";
import { portfolioData, resolveAsset } from "@/data/portfolioData";
import { slugify } from "@/lib/slugs";

export default function Projects() {
	return (
		<section id="section-1" className="py-8 sm:py-28 ml-0 sm:ml-4 lg:ml-8">
			<h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-bold leading-none">
				Completed
			</h2>
			<h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-bold text-[#718163] mb-8 sm:mb-14 leading-none">
				Projects
			</h2>

			<div className="mt-6 flex flex-col gap-5 max-w-3xl">
				{portfolioData.projects.map((project) => (
					<a
						key={project.title}
						href={`/projects/${slugify(project.title)}`}
						className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-[#E2E7DC] bg-white transition hover:border-[#89977B] hover:shadow-lg hover:shadow-[#30372F]/10"
					>
						<div className="flex items-center bg-[#E2E7DA] p-4 sm:w-[42%] sm:shrink-0">
							<img
								src={resolveAsset(project.image)}
								alt={project.title}
								className="w-full aspect-[4/3] rounded-xl object-cover shadow-md shadow-[#30372F]/10"
							/>
						</div>

						<div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
							<div className="flex items-start justify-between gap-3">
								<h3 className="text-xl font-bold text-[#30372F]">
									{project.title}
								</h3>
								<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EBEEE5] text-[#30372F] transition-colors group-hover:bg-[#30372F] group-hover:text-[#F5F6F1]">
									<ArrowUpRight size={18} aria-hidden="true" />
								</span>
							</div>
							<p className="text-sm font-medium text-[#5F6F52]">
								{project.subtitle}
							</p>
							<p className="mt-3 text-sm leading-relaxed text-[#4F584C]">
								{project.description}
							</p>

							<div className="mt-auto flex flex-wrap gap-2 pt-4">
								{project.tags.map((tag) => (
									<span
										key={tag}
										className="rounded-md bg-[#EBEEE5] px-2 py-1 text-xs text-[#3F473B]"
									>
										{tag}
									</span>
								))}
							</div>
						</div>
					</a>
				))}
			</div>
		</section>
	);
}
