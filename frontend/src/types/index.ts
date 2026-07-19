export type ID = string;

export type User = {
  id: ID;
  name: string;
  email: string;
  headline: string;
  location: string;
  avatar: string;
  cover: string;
  followers: number;
  following: number;
  connections: number;
  profileViews: number;
  languages: string[];
};

export type Post = {
  id: ID;
  author: User;
  content: string;
  image?: string;
  video?: string;
  createdAt: string;
  likes: number;
  comments: Comment[];
  reposts: number;
  bookmarked?: boolean;
};

export type Comment = {
  id: ID;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  replies?: Comment[];
  isMine?: boolean;
};

export type Experience = {
  id: ID;
  company: string;
  title: string;
  location: string;
  period: string;
  description: string;
};

export type Education = {
  id: ID;
  school: string;
  degree: string;
  period: string;
};

export type Job = {
  id: ID;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  postedAt: string;
  saved?: boolean;
  applied?: boolean;
};

export type Company = {
  id: ID;
  name: string;
  tagline: string;
  followers: number;
  employees: number;
  logo: string;
  followed?: boolean;
};

export type Conversation = {
  id: ID;
  participant: User;
  online: boolean;
  typing?: boolean;
  messages: Message[];
};

export type Message = {
  id: ID;
  senderId: ID;
  body: string;
  image?: string;
  createdAt: string;
};

export type NotificationItem = {
  id: ID;
  actor: User;
  message: string;
  read: boolean;
  createdAt: string;
};
