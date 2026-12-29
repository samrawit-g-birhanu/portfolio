import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { slugify } from "@/lib/slugs";

export default function Publications() {
	return (
		<section id="section-4" className="py-8 sm:py-28 ml-0 sm:ml-4 lg:ml-8">
			<h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-bold leading-none">
				Research &amp;
			</h2>
			<h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-bold text-[#718163] mb-8 sm:mb-14 leading-none">
				Publications
			</h2>

			<div className="max-w-[42rem]">
				{portfolioData.publications.map((pub) => {
					const content = (
						<>
							<div className="flex items-start justify-between">
								<div className="flex-1 min-w-0">
									<div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
										<span
											className={`text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full ${
												pub.status === "published"
													? "bg-green-500/40 text-[#5F6F52]"
													: "bg-yellow-500/40 text-[#75653C]"
											}`}
										>
											{pub.status === "published" ? "Published" : "In Progress"}
										</span>
										<span className="text-[10px] sm:text-xs text-[#636B5E]">
											{pub.type}
										</span>
									</div>
									<h3
										className={`text-lg sm:text-xl font-bold ${
											pub.link
												? "group-hover:text-[#5F6F52] transition-colors"
												: ""
										}`}
									>
										{pub.title}
									</h3>
									<p className="text-[#4F584C] mt-2 text-sm sm:text-base leading-relaxed">
										{pub.description}
									</p>
									{pub.advisor && (
										<p className="text-[#636B5E] mt-2 text-xs sm:text-sm">
											Advisor: {pub.advisor}
										</p>
									)}
								</div>
								{pub.link && (
									<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EBEEE5] text-[#30372F] transition-colors group-hover:bg-[#30372F] group-hover:text-[#F5F6F1] ml-2">
										<ArrowUpRight size={18} aria-hidden="true" />
									</span>
								)}
							</div>
						</>
					);

					return (
						<a
							key={pub.title}
							href={`/publications/${slugify(pub.title)}`}
							className="block group py-6 border-b border-[#D5DCCB]"
						>
							{content}
						</a>
					);
				})}
			</div>
		</section>
	);
}
