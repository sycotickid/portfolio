export interface Profile {
	id: number;
	name: string;
	title: string;
	summary: string;
	email: string;
	linkedin: string;
}

export interface Experience {
	id: number;
	company: string;
	title: string;
	location: string;
	start_date: string;
	end_date: string;
	description: string;
	link?: string;
}

export interface Education {
	id: number;
	degree: string;
	institution: string;
	year: number;
	link?: string;
}

export interface Skill {
	id: number;
	name: string;
	category: string;
	icon?: string;
	link?: string;
}

export interface Project {
	id: number;
	title: string;
	description: string;
	thumbnail?: string;
	link?: string;
	tech: string[];
}

export const profileData: Profile = {
	id: 1,
	name: "Javier Gonzalez",
	title: "Software Engineer",
	summary:
		'🖥️ I am a full-stack engineer - Miami born, Dallas based - and I have been developing software for over ten years. I specialize in building and refactoring enterprise systems with modern tech stacks. There is something in every part of the "stack" that I enjoy: creating sleek and intuitive front-ends, architecting robust and clean back-ends, designing a data layer that almost sings with simplicity. ✨Recently I have enjoyed using AI tools to accelerate my development and explore things I haven\'t been able to before.\n🕹️ I enjoy spending my free-time as a hobby game developer, combining my technical skills with my interest in the arts, not to mention my love for video games themselves.',
	email: "javier@javiergonzalez.dev",
	linkedin: "https://linkedin.com/in/javiergonzalezdev",
};

export const experienceData: Experience[] = [
	{
		id: 1,
		company: "PantherSoft @ FIU",
		title: "Front-End Developer",
		location: "Miami, FL",
		start_date: "2014-10",
		end_date: "2015-09",
		description:
			"Designed and built UI for internal university web applications and form systems.|Reduced page latency and resolved critical bugs in legacy codebases.",
	},
	{
		id: 2,
		company: "Drive Studio",
		title: "Unreal Developer",
		location: "Vista, CA",
		start_date: "2019-04",
		end_date: "2020-10",
		description:
			"Created photorealistic virtual sets for major global sporting events broadcast to millions.|Authored versatile HLSL material shaders deployed across all studio environments.|Redesigned production delivery workflows, significantly reducing asset turnaround time by 30%.",
	},
	{
		id: 3,
		company: "Revature",
		title: "Full-Stack Software Engineer",
		location: "Remote",
		start_date: "2020-11",
		end_date: "2022-02",
		description:
			"Built and delivered full-stack client applications using Spring Boot and Angular.|Led teams through greenfield application development and live client presentations.",
	},
	{
		id: 4,
		company: "Word on Fire Catholic Ministries",
		title: "Contract Software Engineer",
		location: "Irving, TX",
		start_date: "2021-10",
		end_date: "2024-07",
		description:
			"Built and shipped new feature pages for wordonfire.org using WordPress.|Developed features for the internal web application in Laravel and React.|Designed large-scale internal dashboard sections with Laravel Filament and Tailwind CSS.",
	},
	{
		id: 5,
		company: "Paycom",
		title: "Senior Software Engineer",
		location: "Grapevine, TX",
		start_date: "2022-03",
		end_date: "2026-05",
		description:
			"Delivered full-stack features across internal tools and customer-facing applications for a payroll platform serving over 6M employees globally, working within a cross-functional team of 7 engineers.|Drove ground-up rewrites of 3-5 major front-end applications, migrating legacy codebases to modern React/TypeScript and redesigning their APIs and data models, reducing technical debt and improving maintainability across the platform.|Contributed front-end engineering to Paycom International, helping deliver localized product experiences across 4 international markets as part of the company's global expansion initiative.|Adopted OpenCode with Kimi v2.6 to accelerate development workflows, leveraging agentic AI to scaffold, refactor, and ship production features with significantly reduced cycle time.",
	},
	{
		id: 6,
		company: "Pricestack",
		title: "Principal Software Engineer",
		location: "Remote",
		start_date: "2026-06",
		end_date: "Present",
		description:
			"Own and maintain the flagship application - determine what features are implemented while ensuring functionality and feedback is incorporated, when appropriate.|Research and implement SDLC procedures to streamline the development workflow for the growing development team.|Build and introduce internal tools to make everyone's jobs more streamlined and efficient - allowing everyone more time to work on what really drives the business forward.",
	},
];

export const educationData: Education[] = [
	{
		id: 1,
		degree: "B.S. Computer Science",
		institution: "Florida International University",
		year: 2015,
	},
	{
		id: 2,
		degree: "B.S. Game Art and Design",
		institution: "John Paul the Great Catholic University",
		year: 2018,
	},
];

export const skillsData: Skill[] = [
	{
		id: 1,
		name: "PHP / Laravel",
		category: "backend",
		icon: "php",
		link: "https://www.php.net",
	},
	{
		id: 2,
		name: ".NET / C#",
		category: "backend",
		icon: "dotnet",
		link: "https://dotnet.microsoft.com",
	},
	{
		id: 3,
		name: "Golang",
		category: "backend",
		icon: "go",
		link: "https://go.dev",
	},
	{
		id: 4,
		name: "Node.js",
		category: "backend",
		icon: "nodedotjs",
		link: "https://nodejs.org",
	},
	{
		id: 5,
		name: "Spring Boot",
		category: "backend",
		icon: "springboot",
		link: "https://spring.io/projects/spring-boot",
	},
	{
		id: 6,
		name: "MySQL",
		category: "backend",
		icon: "mysql",
		link: "https://www.mysql.com",
	},
	{
		id: 7,
		name: "PostgreSQL",
		category: "backend",
		icon: "postgresql",
		link: "https://www.postgresql.org",
	},
	{
		id: 8,
		name: "SQLite",
		category: "backend",
		icon: "sqlite",
		link: "https://www.sqlite.org",
	},
	{
		id: 9,
		name: "Typescript",
		category: "frontend",
		icon: "typescript",
		link: "https://www.typescriptlang.org",
	},
	{
		id: 10,
		name: "React",
		category: "frontend",
		icon: "react",
		link: "https://react.dev",
	},
	{
		id: 11,
		name: "Svelte",
		category: "frontend",
		icon: "svelte",
		link: "https://svelte.dev",
	},
	{
		id: 12,
		name: "Angular",
		category: "frontend",
		icon: "angular",
		link: "https://angular.dev",
	},
	{
		id: 13,
		name: "Tailwind CSS",
		category: "frontend",
		icon: "tailwindcss",
		link: "https://tailwindcss.com",
	},
	{
		id: 14,
		name: "WordPress",
		category: "frontend",
		icon: "wordpress",
		link: "https://wordpress.org",
	},
	{
		id: 15,
		name: "Docker",
		category: "devops",
		icon: "docker",
		link: "https://www.docker.com",
	},
	{
		id: 16,
		name: "Kubernetes",
		category: "devops",
		icon: "kubernetes",
		link: "https://kubernetes.io",
	},
	{ id: 17, name: "REST API Design", category: "devops" },
	{
		id: 18,
		name: "Claude Code / OpenCode",
		category: "tools",
		icon: "claude",
		link: "https://claude.com/product/claude-code",
	},
	{
		id: 19,
		name: "Datastar",
		category: "frontend",
		icon: "datastar",
		link: "https://data-star.dev",
	},
	{
		id: 20,
		name: "Figma",
		category: "tools",
		icon: "figma",
		link: "https://www.figma.com",
	},
	{
		id: 21,
		name: "Unreal Engine",
		category: "gamedev",
		icon: "unrealengine",
		link: "https://www.unrealengine.com",
	},
	{
		id: 22,
		name: "Godot",
		category: "gamedev",
		icon: "godot",
		link: "https://godotengine.org",
	},
	{
		id: 23,
		name: "Blender",
		category: "gamedev",
		icon: "blender",
		link: "https://www.blender.org",
	},
	{
		id: 24,
		name: "Three.JS",
		category: "frontend",
		icon: "threejs",
		link: "https://threejs.org",
	},
];

export const projectsData: Project[] = [
	{
		id: 1,
		title: "Dev Portfolio",
		description:
			"This portfolio — SvelteKit with an in-browser SQLite database powered by sql.js WASM.",
		link: "https://javiergonzalez.dev",
		thumbnail: "/projects/portfolio.jpg",
		tech: ["svelte", "typescript", "sqlite"],
	},
	{
		id: 2,
		title: "Terracana",
		description: "A virtual table-top RPG 3D application that integrates with Discord.",
		link: "https://terracana.sycotic.games",
		thumbnail: "/projects/terracana.jpg",
		tech: ["svelte", "sqlite", "threejs"],
	}
];
