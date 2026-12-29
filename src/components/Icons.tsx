import {
	Home,
	Briefcase,
	GraduationCap,
	BookOpen,
	Settings,
	Mail,
	PenIcon,
	Newspaper,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";

type IconComponent = ComponentType<
	SVGProps<SVGSVGElement> & {
		size?: number | string;
		strokeWidth?: number | string;
	}
>;

function FolderIcon({
	size = 20,
	className = "",
	strokeWidth = 1.5,
}: {
	size?: number | string;
	className?: string;
	strokeWidth?: number | string;
}) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={strokeWidth}
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
		>
			<path d="M7 3V21" />
			<path d="M17 3V21" />
			<path d="M21 7L3 7" />
			<path d="M21 17L3 17" />
		</svg>
	);
}

const navIconMap: Record<string, IconComponent> = {
	home: Home as IconComponent,
	projects: FolderIcon,
	experience: Briefcase as IconComponent,
	education: GraduationCap as IconComponent,
	publications: BookOpen as IconComponent,
	skills: Settings as IconComponent,
	contact: Mail as IconComponent,
	blog: Newspaper as IconComponent,
};

export function NavIcon({
	name,
	size = 20,
	className = "",
	strokeWidth = 1.5,
}: {
	name: string;
	size?: number;
	className?: string;
	strokeWidth?: number;
}) {
	const Icon = navIconMap[name];
	if (!Icon) return null;
	return <Icon size={size} className={className} strokeWidth={strokeWidth} />;
}
