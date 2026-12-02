import { Icons } from "@/components/icons";
import {
  Award,
  Baby,
  BookOpen,
  ClipboardCheck,
  Calculator,
  Earth,
  GraduationCap,
  HeartPulse,
  HomeIcon,
  Languages,
  Monitor,
  School,
  Users,
} from "lucide-react";

const iconMap = {
  github: Icons.github,
  linkedin: Icons.linkedin,
  x: Icons.x,
  email: Icons.email,
  home: HomeIcon,
  school: School,
  education: GraduationCap,
  certificate: Award,
  leadership: ClipboardCheck,
  child: Baby,
  users: Users,
  book: BookOpen,
  languages: Languages,
  math: Calculator,
  globe: Earth,
  computer: Monitor,
  health: HeartPulse,
} satisfies Record<string, React.ComponentType<{ className?: string }>>;

export type IconName = keyof typeof iconMap;

export function getIcon(name: string, className?: string): React.ReactNode {
  const Icon = iconMap[name as IconName];
  if (!Icon) return null;
  return <Icon className={className} />;
}
