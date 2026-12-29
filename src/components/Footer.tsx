import { Heart } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Footer() {
	return (
		<footer className="w-full pt-4 pb-6">
			<p className="text-xs text-[#636B5E] flex items-center justify-center gap-1.5">
				<span>© {portfolioData.footerYear}</span>
				<span className="text-[#4F584C]">·</span>
				<span>Made with</span>
				<Heart
					size={14}
					className="text-red-500 animate-pulse-slow"
					fill="currentColor"
				/>
				{/* <span>{portfolioData.footerLocation}</span> */}
			</p>
		</footer>
	);
}
