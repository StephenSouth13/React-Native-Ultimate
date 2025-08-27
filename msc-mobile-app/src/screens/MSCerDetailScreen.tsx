import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const MSCerDetailScreen = ({ route }) => {
    const { member } = route.params; // Assuming member data is passed through navigation

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.name}>{member.name}</Text>
                <Text style={styles.title}>{member.title}</Text>
            </View>
            <View style={styles.introduction}>
                <Text style={styles.sectionTitle}>Giới thiệu</Text>
                <Text style={styles.introText}>{member.introduction}</Text>
            </View>
            <View style={styles.skills}>
                <Text style={styles.sectionTitle}>Kỹ năng/Thành tựu</Text>
                <Text style={styles.skillsText}>{member.skills.join(', ')}</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    header: {
        alignItems: 'center',
        marginBottom: 24,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    title: {
        fontSize: 18,
        color: '#666',
    },
    introduction: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    introText: {
        fontSize: 16,
        lineHeight: 24,
    },
    skills: {
        marginBottom: 24,
    },
    skillsText: {
        fontSize: 16,
        lineHeight: 24,
    },
});

export default MSCerDetailScreen;