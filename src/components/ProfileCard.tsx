import { useState } from "react";
import { Mail, Copy, Check, ChevronDown } from "lucide-react";
import { portfolioData, resolveAsset } from "@/data/portfolioData";
import { SocialIcon } from "./SocialIcons";

export default function ProfileCard() {
	const [emailsOpen, setEmailsOpen] = useState(false);
	const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

	const handleCopy = (email: string) => {
		navigator.clipboard.writeText(email);
		setCopiedEmail(email);
		setTimeout(() => setCopiedEmail(null), 2000);
	};

	return (
		<div className="w-full max-w-[300px] flex-shrink-0">
			<div className="bg-[#30372F] pb-8 shadow-2xl relative">
				<div className="flex justify-center mb-6">
					<div className="w-[100%] aspect-[5/4] overflow-hidden">
						<img
							src={resolveAsset(portfolioData.profileImage)}
							alt={portfolioData.name}
							className="w-full h-full object-cover object-top"
						/>
					</div>
				</div>

				<h2 className="text-xl font-bold text-[#F5F6F1] text-center mb-4">
					{portfolioData.name}
				</h2>
				<p className="text-[#D5D9C9] px-8 text-sm text-center leading-relaxed mb-5">
					{portfolioData.tagline}
				</p>
				{/* <p className="text-[#4F584C] text-xs text-center mb-6">
					{portfolioData.location}
				</p> */}

				<div className="flex items-center justify-center gap-3">
					{portfolioData.socialLinks.map((social) => (
						<a
							key={social.label}
							href={social.url}
							target="_blank"
							rel="noopener noreferrer"
							className="w-7 h-7 rounded-md bg-gray-100 flex items-center justify-center text-[#4F584C] transition-all duration-200"
							style={{ ["--hover-color" as string]: social.hoverColor }}
							onMouseEnter={(e) => {
								e.currentTarget.style.backgroundColor = social.hoverColor;
								e.currentTarget.style.color = "white";
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.backgroundColor = "";
								e.currentTarget.style.color = "";
							}}
							title={social.label}
						>
							<SocialIcon name={social.icon} size={16} />
						</a>
					))}

					<button
						onClick={() => setEmailsOpen(!emailsOpen)}
						className="relative px-2 h-7 rounded-md flex items-center gap-1 transition-all duration-200 bg-gray-100 text-[#4F584C] hover:bg-[#5F6F52] hover:text-white"
						title="Show emails"
					>
						<Mail size={16} strokeWidth={1.5} />
						<ChevronDown
							size={10}
							className={`transition-transform duration-200 ${emailsOpen ? "rotate-180" : ""}`}
						/>
					</button>
				</div>

				<div
					className={`overflow-hidden transition-all duration-300 ease-out ${
						emailsOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
					}`}
				>
					<div className="space-y-2">
						{portfolioData.emails.map((email) => (
							<div
								key={email.address}
								className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 group"
							>
								<a href={`mailto:${email.address}`} className="flex-1 min-w-0">
									<p className="text-[10px] uppercase tracking-wider text-[#4F584C] font-medium">
										{email.label}
									</p>
									<p className="text-xs text-[#636B5E] truncate hover:text-[#5F6F52] transition-colors">
										{email.address}
									</p>
								</a>
								<button
									onClick={() => handleCopy(email.address)}
									className="ml-2 p-1.5 rounded-md hover:bg-gray-200 text-[#4F584C] hover:text-[#4F584C] transition-all"
									title="Copy email"
								>
									{copiedEmail === email.address ? (
										<Check size={14} />
									) : (
										<Copy size={14} />
									)}
								</button>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
