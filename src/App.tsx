import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Publications from "@/components/Publications";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { portfolioData } from "@/data/portfolioData";

function App() {
	const [ready, setReady] = useState(false);

	useEffect(() => {
		let active = true;
		supabase
			.from("portfolio_content")
			.select("content")
			.eq("id", "main")
			.maybeSingle()
			.then(({ data }) => {
				if (!active) return;
				if (data?.content) Object.assign(portfolioData, data.content);
				setReady(true);
			});
		return () => {
			active = false;
		};
	}, []);

	if (!ready) {
		return (
			<main className="min-h-screen bg-portfolio-bg text-white flex items-center justify-center">
				Loading...
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-portfolio-bg text-white">
			<Navbar />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
				<div className="flex flex-col lg:flex-row gap-12 sm:gap-16 lg:gap-24 lg:items-start">
					<div className="flex justify-center lg:justify-start lg:sticky lg:top-28 lg:self-start lg:mt-6">
						<ProfileCard />
					</div>

					<div className="flex-1 max-w-4xl">
						<Hero />
						<Projects />
						<Experience />
						<Education />
						<Publications />
						<Skills />
						<Contact />
					</div>
				</div>
			</div>

			<Footer />
		</main>
	);
}

export default App;
