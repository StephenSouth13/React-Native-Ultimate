/**
 * @file src/mock/data.ts
 * @context Contains mock data for development purposes.
 * @description This file provides sample data structures that can be used in the application before the backend API is implemented.
 */

export const mockMentors = [
    {
        id: '1',
        name: 'Phan Huỳnh Anh',
        title: 'Senior Developer',
        avatar: 'https://example.com/avatars/1.jpg',
        biography: 'Experienced developer with a passion for teaching and mentoring.',
        socialLinks: {
            linkedin: 'https://linkedin.com/in/phanhuynhanh',
            github: 'https://github.com/phanhuynhanh',
        },
        experience: [
            {
                company: 'Tech Company A',
                position: 'Lead Developer',
                duration: '2018 - Present',
            },
            {
                company: 'Tech Company B',
                position: 'Junior Developer',
                duration: '2016 - 2018',
            },
        ],
        projects: [
            { id: '1', name: 'Project A' },
            { id: '2', name: 'Project B' },
        ],
    },
    // Add more mock mentors as needed
];

export const mockMSCers = [
    {
        id: '1',
        name: 'Pham Hoang Minh Khanh',
        title: 'MSC Member',
        avatar: 'https://example.com/avatars/2.jpg',
        background: 'A dedicated member of the MSC community with a focus on personal growth and collaboration.',
        skills: ['JavaScript', 'React Native', 'Node.js'],
    },
    // Add more mock MSCers as needed
];

export const mockArticles = [
    {
        id: '1',
        title: 'Understanding React Native',
        author: 'John Doe',
        date: '2023-01-01',
        category: 'Development',
        thumbnail: 'https://example.com/thumbnails/1.jpg',
        content: 'This article explains the basics of React Native...',
    },
    // Add more mock articles as needed
];

export const mockPartners = [
    {
        id: '1',
        name: 'Partner Company A',
        logo: 'https://example.com/logos/partner-a.png',
        description: 'A leading company in tech solutions.',
    },
    // Add more mock partners as needed
];