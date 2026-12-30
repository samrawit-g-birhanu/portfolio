import About from "@/components/About";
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
import {
	BlogIndex,
	BlogPostPage,
	ProjectDetail,
	PublicationDetail,
} from "@/components/DetailPages";
import { getPath } from "@/lib/paths";

function App() {
	const [ready, setReady] = useState(false);
	// const [path, setPath] = useState(window.location.pathname);
	const [path, setPath] = useState(getPath()); // line 19

	useEffect(() => {
		let active = true;
		supabase
			.from("portfolio_content")
			.select("content")
			.eq("id", "main")
			.maybeSingle()
			.then(({ data }) => {
				if (!active) return;
				if (data?.content) {
					Object.assign(portfolioData, data.content);
					const content = data.content as Record<string, unknown>;
					if (Array.isArray(content.projects)) {
						portfolioData.projects =
							content.projects as typeof portfolioData.projects;
					}
				}
				setReady(true);
			});
		return () => {
			active = false;
		};
	}, []);

	useEffect(() => {
		const update = () => setPath(getPath());
		window.addEventListener("popstate", update);
		return () => window.removeEventListener("popstate", update);
	}, []);

	if (!ready) {
		return (
			<main className="min-h-screen bg-[#F5F6F1] text-[#30372F] flex items-center justify-center">
				Loading...
			</main>
		);
	}

	if (path.startsWith("/projects/"))
		return (
			<ProjectDetail slug={decodeURIComponent(path.split("/").pop() || "")} />
		);
	if (path.startsWith("/publications/"))
		return (
			<PublicationDetail
				slug={decodeURIComponent(path.split("/").pop() || "")}
			/>
		);
	if (path === "/blog") return <BlogIndex />;
	if (path.startsWith("/blog/"))
		return (
			<BlogPostPage slug={decodeURIComponent(path.split("/").pop() || "")} />
		);

	return (
		<main className="min-h-screen bg-[#F5F6F1] text-[#30372F]">
			<Navbar />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
				<div className="flex flex-col lg:flex-row gap-12 sm:gap-16 lg:gap-24 lg:items-start">
					<div className="flex justify-center lg:sticky lg:top-1/2 lg:-translate-y-1/2 lg:self-start">
						<ProfileCard />
					</div>

					<div className="flex-1 max-w-4xl">
						<Hero />
						<About />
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
