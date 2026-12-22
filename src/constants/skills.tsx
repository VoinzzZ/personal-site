import type { ReactNode } from "react";
import {
  SiTypescript,
  SiGo,
  SiReact,
  SiFlutter,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiDocker,
  SiNodedotjs,
  SiExpress,
  SiGit,
  SiSupabase,
  SiTailwindcss,
  SiMongodb,
  SiJavascript,
  SiCplusplus,
  SiDart,
  SiLinux,
  SiGnubash,
  SiGooglecloud,
  SiLaravel,
  SiPhp,
  SiMysql,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import { FaAws } from "react-icons/fa";
import ClaudeCodeIcon from "@/components/icons/ClaudeCodeIcon";
import AntigravityIcon from "@/components/icons/AntigravityIcon";
import CodexIcon from "@/components/icons/CodexIcon";
import HermesAgentIcon from "@/components/icons/HermesAgentIcon";
import { SiPostman } from "react-icons/si";
import { IoLogoVercel } from "react-icons/io5";

export interface Skill {
  name: string;
  icon: ReactNode;
  iconColor: string;
}

export const skills: Skill[] = [
  // Programming Languages
  { name: "TypeScript", icon: <SiTypescript />, iconColor: "#3178C6" },
  { name: "JavaScript", icon: <SiJavascript />, iconColor: "#F7DF1E" },
  { name: "Go", icon: <SiGo />, iconColor: "#00ADD8" },
  { name: "PHP", icon: <SiPhp />, iconColor: "#777BB4" },
  { name: "C++", icon: <SiCplusplus />, iconColor: "#00599C" },
  { name: "Dart", icon: <SiDart />, iconColor: "#0175C2" },

  // Frameworks & Libraries
  { name: "React", icon: <SiReact />, iconColor: "#61DAFB" },
  { name: "React Native", icon: <SiReact />, iconColor: "#61DAFB" },
  { name: "Flutter", icon: <SiFlutter />, iconColor: "#02569B" },
  { name: "Next.js", icon: <SiNextdotjs />, iconColor: "#000000" },
  { name: "Express.js", icon: <SiExpress />, iconColor: "#000000" },
  { name: "Laravel", icon: <SiLaravel />, iconColor: "#FF2D20" },
  { name: "Node.js", icon: <SiNodedotjs />, iconColor: "#339933" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, iconColor: "#06B6D4" },
  { name: "Prisma", icon: <SiPrisma />, iconColor: "#000000" },
  

  // Databases
  { name: "PostgreSQL", icon: <SiPostgresql />, iconColor: "#4169E1" },
  { name: "MongoDB", icon: <SiMongodb />, iconColor: "#47A248" },
  { name: "MySQL", icon: <SiMysql />, iconColor: "#4479A1" },
  { name: "SQL Server", icon: <DiMsqlServer />, iconColor: "#CC2927" },
  { name: "Supabase", icon: <SiSupabase />, iconColor: "#3FCF8E" },

  // DevOps & Cloud
  { name: "Git", icon: <SiGit />, iconColor: "#F05032" },
  { name: "Docker", icon: <SiDocker />, iconColor: "#2496ED" },
  { name: "Postman", icon: <SiPostman />, iconColor: "#FF6C37" },
  { name: "AWS", icon: <FaAws />, iconColor: "#FF9900" },
  { name: "GCP", icon: <SiGooglecloud />, iconColor: "#4285F4" },
  { name: "Vercel", icon: <IoLogoVercel />, iconColor: "#000000" },

  // OS & Terminal
  { name: "Linux", icon: <SiLinux />, iconColor: "#000000" },
  
  
  { name: "Bash", icon: <SiGnubash />, iconColor: "#4EAA25" },
  

  // AI & Autonomous Tools
  { name: "Claude Code", icon: <ClaudeCodeIcon />, iconColor: "#D97757" },
  { name: "Antigravity", icon: <AntigravityIcon />, iconColor: "#3B82F6" },
  { name: "Codex", icon: <CodexIcon />, iconColor: "#3B82F6" },
  { name: "Hermes Agent", icon: <HermesAgentIcon />, iconColor: "#18181B" },
];
