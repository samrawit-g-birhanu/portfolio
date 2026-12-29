import { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolioData";
import { NavIcon } from "./Icons";

export default function Navbar() {
	const [visible, setVisible] = useState(true);
	const [activeSection, setActiveSection] = useState("section-0");

	useEffect(() => {
		let lastScrollY = window.scrollY;
		let ticking = false;

		const handleScroll = () => {
			if (!ticking) {
				window.requestAnimationFrame(() => {
					const currentScrollY = window.scrollY;
					if (currentScrollY > lastScrollY && currentScrollY > 200) {
						setVisible(false);
					} else {
						setVisible(true);
					}
					lastScrollY = currentScrollY;
					ticking = false;
				});
				ticking = true;
			}
		};

		const handleIntersection = (entries: IntersectionObserverEntry[]) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					setActiveSection(entry.target.id);
				}
			});
		};

		const observer = new IntersectionObserver(handleIntersection, {
			rootMargin: "-40% 0px -55% 0px",
		});

		portfolioData.navLinks.forEach((link) => {
			const el = document.getElementById(link.id);
			if (el) observer.observe(el);
		});

		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
			observer.disconnect();
		};
	}, []);

	return (
		<nav
			className={`fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 transition-transform duration-300 ease-in-out ${
				visible ? "translate-y-0" : "-translate-y-[120%]"
			}`}
		>
			<div className="bg-white/95 backdrop-blur-md rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2.5 sm:gap-4 shadow-lg shadow-[#30372F]/5">
				{portfolioData.navLinks.map((link) => (
					<a
						key={link.id}
						href={`#${link.id}`}
						className={`relative group p-1 sm:p-0 transition-colors ${
							activeSection === link.id
								? "text-[#5F6F52]"
								: "text-[#4F584C] hover:text-[#30372F] active:text-[#5F6F52]"
						}`}
					>
						<NavIcon name={link.icon} size={20} strokeWidth={1.5} />
						<span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#30372F] text-[#fff] text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none hidden sm:block">
							{link.label}
						</span>
					</a>
				))}
				{/* <a
          href="/blog"
          aria-label="Blog"
          className="relative group p-1 sm:p-0 text-[#4F584C] transition-colors hover:text-[#30372F]"
        >
          <NavIcon name="blog" size={20} strokeWidth={1.5} />
          <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#30372F] text-[#fff] text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none hidden sm:block">
            Blog
          </span>
        </a> */}
			</div>
		</nav>
	);
}
