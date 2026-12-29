import { Code2, Compass, Coffee } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

// Edit your words here
const intro =
	"Nice to meet you. I'm a software engineer who [what you build and who it's for].";

const notes = [
	{
		icon: Code2,
		title: "What I do",
		text: "[Your main work and stack, in one or two sentences.]",
	},
	{
		icon: Compass,
		title: "What I'm exploring",
		text: "[Areas of engineering you want to go deeper in.]",
	},
	{ icon: Coffee, title: "Outside of work", text: "[A hobby or two.]" },
];

export default function About() {
	const firstName = portfolioData.name.split(" ")[0];

	return (
		<section id="about" className="py-16 sm:py-28 ml-0 sm:ml-4 lg:ml-8">
			<div className="bg-[#E2E7DA] p-7 sm:p-10">
				<h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#30372F]">
					Hi, I'm {firstName}
				</h2>
				<p className="mt-4 max-w-lg text-lg leading-relaxed text-[#3F473B]">
					{intro}
				</p>
			</div>

			<div className="mt-3 grid gap-3 sm:grid-cols-3">
				{notes.map(({ icon: Icon, title, text }) => (
					<div
						key={title}
						className="rounded-2xl border border-[#E2E7DC] bg-white p-5"
					>
						<span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#30372F] text-[#EBEEE5]">
							<Icon size={20} strokeWidth={1.5} aria-hidden="true" />
						</span>
						<h3 className="mt-4 font-bold text-[#30372F]">{title}</h3>
						<p className="mt-1 text-sm leading-relaxed text-[#4F584C]">
							{text}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}
