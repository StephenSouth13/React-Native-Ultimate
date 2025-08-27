/**
 * @file src/screens/ProjectsScreen.tsx
 * @context Replicates the ongoing or completed projects page within the MSC community.
 * @description A screen that displays a list of projects, showcasing their details and status.
 *
 * @features:
 * 1. **Page Title:** "Dự án của MSC".
 * 2. **Project List:** A vertical list of projects, each represented by a `ProjectCard` component.
 * 3. **ProjectCard Component:** Displays project title, description, and status. Tapping on a card navigates to a detailed project view.
 * 4. **Filter/Sort Options:** Optional feature to filter or sort projects based on criteria like status or date.
 *
 * @style: Clean and professional layout, ensuring readability and easy navigation.
 */

import React from 'react';
import { View, Text, FlatList } from 'react-native';
import ProjectCard from '../components/ProjectCard'; // Assuming ProjectCard component exists

const projectsData = [
    // Mock data for projects
    { id: '1', title: 'Project Alpha', description: 'Description of Project Alpha', status: 'Ongoing' },
    { id: '2', title: 'Project Beta', description: 'Description of Project Beta', status: 'Completed' },
    // Add more projects as needed
];

const ProjectsScreen = () => {
    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Dự án của MSC</Text>
            <FlatList
                data={projectsData}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProjectCard title={item.title} description={item.description} status={item.status} />
                )}
            />
        </View>
    );
};

export default ProjectsScreen;