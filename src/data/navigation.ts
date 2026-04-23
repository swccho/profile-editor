export type NavItem = {
  id: string;
  label: string;
  href: string;
  fileLabel: string; // VS Code-style label e.g. "About.tsx"
  /** Path segments shown under tabs (IDE breadcrumb bar). */
  breadcrumb: readonly string[];
  showInSidebar: boolean;
  icon:
    | "home"
    | "about"
    | "skills"
    | "projects"
    | "experience"
    | "contact";
};

export const navItems: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    fileLabel: "home.tsx",
    breadcrumb: ["src", "app", "home.tsx"],
    showInSidebar: true,
    icon: "home",
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    fileLabel: "about.tsx",
    breadcrumb: ["src", "app", "about.tsx"],
    showInSidebar: true,
    icon: "about",
  },
  {
    id: "skills",
    label: "Skills",
    href: "/skills",
    fileLabel: "Skills.tsx",
    breadcrumb: ["src", "app", "skills", "page.tsx"],
    showInSidebar: true,
    icon: "skills",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    fileLabel: "Projects.tsx",
    breadcrumb: ["src", "app", "projects", "page.tsx"],
    showInSidebar: true,
    icon: "projects",
  },
  {
    id: "experience",
    label: "Experience",
    href: "/experience",
    fileLabel: "Experience.tsx",
    breadcrumb: ["src", "app", "experience", "page.tsx"],
    showInSidebar: true,
    icon: "experience",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    fileLabel: "Contact.tsx",
    breadcrumb: ["src", "app", "contact", "page.tsx"],
    showInSidebar: true,
    icon: "contact",
  },
];

export const sidebarItems = navItems.filter((item) => item.showInSidebar);

