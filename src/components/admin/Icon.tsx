import {
  Award,
  BarChart3,
  Building2,
  CalendarDays,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Home,
  Images,
  Info,
  LayoutDashboard,
  MessageSquare,
  Newspaper,
  Phone,
  Settings,
  KeyRound,
  ShieldCheck,
  UserPlus,
  UserSquare2,
  Users,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Award,
  BarChart3,
  Building2,
  CalendarDays,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Home,
  Images,
  Info,
  LayoutDashboard,
  MessageSquare,
  Newspaper,
  Phone,
  Settings,
  KeyRound,
  ShieldCheck,
  UserPlus,
  UserSquare2,
  Users,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = MAP[name] ?? Info;
  return <Cmp className={className ?? "h-5 w-5"} />;
}
