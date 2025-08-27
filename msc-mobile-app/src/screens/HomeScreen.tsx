import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../components/common/Button';

const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to MSC Mobile App</Text>
            <Text style={styles.subtitle}>Explore our features:</Text>
            <Button title="View Courses" onPress={() => { /* Navigate to CoursesScreen */ }} />
            <Button title="Meet Our Mentors" onPress={() => { /* Navigate to MentorScreen */ }} />
            <Button title="Check Projects" onPress={() => { /* Navigate to ProjectsScreen */ }} />
            <Button title="Read Articles" onPress={() => { /* Navigate to ArticlesScreen */ }} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#F5F5F5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 18,
        marginBottom: 24,
    },
});

export default HomeScreen;