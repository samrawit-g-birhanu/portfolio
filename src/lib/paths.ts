const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// "/portfolio/blog/" -> "/blog"
export const getPath = () => {
	const { pathname } = window.location;
	const path = pathname.startsWith(base)
		? pathname.slice(base.length)
		: pathname;
	return path.replace(/\/+$/, "") || "/";
};

// "/blog" -> "/portfolio/blog"
export const withBase = (path: string) => `${base}${path}`;
