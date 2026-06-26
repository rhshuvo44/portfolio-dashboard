import {
  LayoutDashboard,
  User,
  Sparkles,
  FolderKanban,
  Briefcase,
  GraduationCap,
  Award,
  Quote,
  Mail,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badgeKey?: "unreadMessages";
}

export const NAV_ITEMS: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Profile", href: "/profile", icon: User },
  { title: "Skills", href: "/skills", icon: Sparkles },
  { title: "Projects", href: "/projects", icon: FolderKanban },
  { title: "Experience", href: "/experience", icon: Briefcase },
  { title: "Education", href: "/education", icon: GraduationCap },
  { title: "Certifications", href: "/certifications", icon: Award },
  { title: "Testimonials", href: "/testimonials", icon: Quote },
  { title: "Messages", href: "/messages", icon: Mail, badgeKey: "unreadMessages" },
  { title: "Settings", href: "/settings", icon: Settings },
];
