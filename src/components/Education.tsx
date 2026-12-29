import { Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Education() {
	return (
		<section id="section-3" className="py-8 sm:py-28 ml-0 sm:ml-4 lg:ml-8">
			<h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-bold leading-none">
				Academic
			</h2>
			<h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-bold text-[#718163] mb-8 sm:mb-14 leading-none">
				Background
			</h2>

			<div className="space-y-6 sm:space-y-8 max-w-2xl">
				{portfolioData.education.map((edu) => (
					<div
						key={edu.school}
						className="group py-3 sm:py-4 border-l-2 border-[#5F6F52]/30 pl-4 sm:pl-6 hover:border-[#5F6F52] transition-colors"
					>
						<h3 className="text-xl sm:text-2xl font-bold group-hover:text-[#5F6F52] transition-colors">
							{edu.school}
						</h3>
						<p className="text-[#3F473B] mt-1 text-base sm:text-lg">
							{edu.degree}
						</p>
						<p className="text-sm sm:text-base text-[#636B5E] mt-2">
							{edu.period}
						</p>
						<div className="mt-2 sm:mt-3 flex items-start sm:items-center gap-2">
							<Trophy size={16} className="text-[#5F6F52] flex-shrink-0" />
							<span className="text-[#4F584C] text-xs sm:text-sm">
								{edu.highlight}
							</span>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
