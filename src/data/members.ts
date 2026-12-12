import type { Member } from "@/types";

export const members: Member[] = [
  {
    id: "1",
    name: "HA C KE",
    slug: "ha-c-ke",
    role: "Founder & CEO",
    title: "Founder & CEO",
    bio: "Visionary leader of Cyber 17 Official. Specializes in offensive security, red team operations, and building elite cyber defense capabilities. Driving the mission to create world-class security tools and train the next generation of defenders.",
    image: "/members/ha-c-ke.jpg",
    skills: [
      "Red Team Operations",
      "Bug Bounty",
      "Web Application Security",
      "Leadership",
      "Tool Development",
      "Threat Intelligence",
    ],
    socials: {
      github: "https://github.com",
      telegram: "https://t.me",
    },
    isVisible: true,
    isFounder: true,
    order: 1,
  },
  {
    id: "2",
    name: "Sk Sumon BBH",
    slug: "sk-sumon-bbh",
    role: "Co-Founder & CEO",
    title: "Co-Founder & CEO",
    bio: "Co-founder and strategic force behind Cyber 17. Expert in bug bounty hunting, vulnerability research, and full-stack security tooling. Focused on scaling the team's impact across offensive and defensive domains.",
    image: "/members/sk-sumon-bbh.jpg",
    skills: [
      "Bug Bounty Hunting",
      "Vulnerability Research",
      "Full-stack Development",
      "AI Security",
      "Team Building",
      "OSINT",
    ],
    socials: {
      github: "https://github.com",
      telegram: "https://t.me",
    },
    isVisible: true,
    isFounder: true,
    order: 2,
  },
  {
    id: "3",
    name: "Member Alpha",
    slug: "member-alpha",
    role: "Lead",
    title: "Red Team Lead",
    bio: "Leads red team engagements and advanced exploitation research. Passionate about building reliable offensive tooling and mentoring junior researchers.",
    skills: ["Red Teaming", "Exploit Development", "Network Security", "Python"],
    socials: {},
    isVisible: true,
    isFounder: false,
    order: 3,
  },
  {
    id: "4",
    name: "Member Beta",
    slug: "member-beta",
    role: "Senior",
    title: "AppSec Specialist",
    bio: "Deep expertise in web application security, API testing, and secure code review. Contributes to internal tool development and knowledge sharing.",
    skills: ["Web AppSec", "API Security", "Code Review", "Burp Suite"],
    socials: {},
    isVisible: true,
    isFounder: false,
    order: 4,
  },
  {
    id: "5",
    name: "Member Gamma",
    slug: "member-gamma",
    role: "Member",
    title: "OSINT & Recon",
    bio: "Specializes in open-source intelligence, reconnaissance frameworks, and automated data collection pipelines.",
    skills: ["OSINT", "Reconnaissance", "Automation", "Python"],
    socials: {},
    isVisible: true,
    isFounder: false,
    order: 5,
  },
];

export function getFounders() {
  return members.filter((m) => m.isFounder && m.isVisible).sort((a, b) => a.order - b.order);
}

export function getVisibleMembers() {
  return members.filter((m) => m.isVisible && !m.isFounder).sort((a, b) => a.order - b.order);
}

export function getMemberBySlug(slug: string) {
  return members.find((m) => m.slug === slug && m.isVisible);
}
