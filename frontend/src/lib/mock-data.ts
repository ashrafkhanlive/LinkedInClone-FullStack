import type { Company, Conversation, Education, Experience, Job, NotificationItem, Post, User } from "@/types";

export const users: User[] = [
  {
    id: "u1",
    name: "Ashraf Khan",
    email: "ashraf@example.com",
    headline: "Senior Frontend Engineer | React, Next.js, Design Systems",
    location: "Bengaluru, India",
    avatar: "https://images.unsplash.com/photo-1722969909962-fb17a0023166?auto=format&fit=crop&w=320&q=80",
    cover: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    followers: 18420,
    following: 640,
    connections: 1250,
    profileViews: 312,
    languages: ["English", "Hindi", "Urdu"],
  },
  {
    id: "u2",
    name: "Maya Chen",
    email: "maya@example.com",
    headline: "Product Designer at Atlas Labs",
    location: "Singapore",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    cover: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    followers: 9200,
    following: 410,
    connections: 890,
    profileViews: 145,
    languages: ["English", "Mandarin"],
  },
  {
    id: "u3",
    name: "Daniel Rivera",
    email: "daniel@example.com",
    headline: "Engineering Manager | Hiring Full Stack Developers",
    location: "Austin, TX",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    cover: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
    followers: 22100,
    following: 820,
    connections: 2000,
    profileViews: 487,
    languages: ["English", "Spanish"],
  },
];

export const viewer = users[0];

export const posts: Post[] = [
  {
    id: "p1",
    author: users[1],
    content:
      "A strong design system is not a component library. It is the agreement that lets teams move with confidence.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=80",
    createdAt: "2h",
    likes: 482,
    reposts: 36,
    comments: [
      {
        id: "c1",
        author: users[2],
        content: "This is exactly how I frame it with platform teams.",
        createdAt: "1h",
        likes: 23,
        replies: [
          {
            id: "c1-r1",
            author: viewer,
            content: "Same here. Governance is the quiet superpower.",
            createdAt: "44m",
            likes: 8,
            isMine: true,
          },
        ],
      },
    ],
  },
  {
    id: "p2",
    author: users[2],
    content:
      "We are opening three frontend roles. If you care about performance, accessibility, and thoughtful product craft, my inbox is open.",
    createdAt: "5h",
    likes: 812,
    reposts: 91,
    comments: [],
  },
  {
    id: "p3",
    author: viewer,
    content:
      "Built a dashboard pattern this week that reduced navigation friction across feed, messaging, and search. Small UI decisions compound.",
    createdAt: "1d",
    likes: 235,
    reposts: 18,
    bookmarked: true,
    comments: [],
  },
];

export const experiences: Experience[] = [
  {
    id: "e1",
    company: "Northstar Cloud",
    title: "Senior Frontend Engineer",
    location: "Remote",
    period: "2022 - Present",
    description: "Leading web platform architecture, UI quality, accessibility, and performance.",
  },
  {
    id: "e2",
    company: "PixelForge",
    title: "Frontend Engineer",
    location: "Bengaluru",
    period: "2019 - 2022",
    description: "Built React applications, shared component libraries, and analytics workflows.",
  },
];

export const education: Education[] = [
  { id: "ed1", school: "Delhi Technological University", degree: "B.Tech Computer Science", period: "2015 - 2019" },
];

export const jobs: Job[] = [
  {
    id: "j1",
    title: "Senior Frontend Engineer",
    company: "Atlas Labs",
    location: "Remote",
    type: "Full-time",
    salary: "$120k - $165k",
    postedAt: "1 day ago",
    saved: true,
  },
  {
    id: "j2",
    title: "React Developer",
    company: "BrightPath AI",
    location: "Bengaluru",
    type: "Hybrid",
    salary: "$70k - $95k",
    postedAt: "3 days ago",
    applied: true,
  },
  {
    id: "j3",
    title: "Product Engineer",
    company: "KiteWorks",
    location: "Singapore",
    type: "Full-time",
    salary: "$100k - $130k",
    postedAt: "5 days ago",
  },
];

export const companies: Company[] = [
  {
    id: "co1",
    name: "Atlas Labs",
    tagline: "Building modern collaboration platforms.",
    followers: 420000,
    employees: 3400,
    logo: "AL",
    followed: true,
  },
  {
    id: "co2",
    name: "Northstar Cloud",
    tagline: "Infrastructure for ambitious product teams.",
    followers: 215000,
    employees: 1800,
    logo: "NC",
  },
];

export const conversations: Conversation[] = [
  {
    id: "m1",
    participant: users[1],
    online: true,
    typing: true,
    messages: [
      { id: "m1-1", senderId: "u2", body: "Can you review the profile edit flow?", createdAt: "10:24" },
      { id: "m1-2", senderId: "u1", body: "Yes, I will send notes today.", createdAt: "10:26" },
    ],
  },
  {
    id: "m2",
    participant: users[2],
    online: false,
    messages: [{ id: "m2-1", senderId: "u3", body: "The frontend role is still open.", createdAt: "Yesterday" }],
  },
];

export const notifications: NotificationItem[] = [
  { id: "n1", actor: users[1], message: "commented on your post", read: false, createdAt: "12m" },
  { id: "n2", actor: users[2], message: "sent you a connection request", read: false, createdAt: "1h" },
  { id: "n3", actor: users[1], message: "viewed your profile", read: true, createdAt: "Yesterday" },
];

export const trendingNews = [
  "AI roles continue to reshape hiring pipelines",
  "Remote-first companies invest in async tools",
  "Design systems teams move closer to platform engineering",
  "Startups increase demand for full-stack product engineers",
];

export const testimonials = [
  {
    quote: "The product feels focused, fast, and familiar enough for business users to adopt immediately.",
    name: "Nisha Patel",
    title: "VP Product, Cloudlane",
  },
  {
    quote: "A polished professional network UI with the right architecture for real API integration.",
    name: "Oliver Brooks",
    title: "Engineering Director",
  },
];
