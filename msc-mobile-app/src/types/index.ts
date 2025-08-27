// This file exports TypeScript types and interfaces used throughout the application for better type safety.

export interface Profile {
    id: string;
    name: string;
    title: string;
    avatarUrl: string;
}

export interface Article {
    id: string;
    title: string;
    author: string;
    publicationDate: string;
    thumbnailUrl: string;
    category: string;
    content: string;
}

export interface Mentor {
    id: string;
    name: string;
    title: string;
    biography: string;
    experience: Experience[];
    projects: Project[];
}

export interface Experience {
    company: string;
    position: string;
    duration: string;
}

export interface Project {
    id: string;
    title: string;
    description: string;
}

export interface MSCer {
    id: string;
    name: string;
    title: string;
    avatarUrl: string;
    background: string;
    skills: string[];
}

export interface Partner {
    id: string;
    name: string;
    logoUrl: string;
    description: string;
}