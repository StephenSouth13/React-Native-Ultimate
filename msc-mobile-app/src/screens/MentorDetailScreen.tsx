import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { TabView, TabBar } from 'react-native-tab-view';
import styles from './styles'; // Assuming you have a styles file for consistent styling

const MentorDetailScreen = ({ route }) => {
    const { mentor } = route.params; // Assuming mentor data is passed via navigation params

    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'bio', title: 'Giới thiệu' },
        { key: 'experience', title: 'Kinh nghiệm' },
        { key: 'projects', title: 'Dự án' },
    ]);

    const renderScene = ({ route }) => {
        switch (route.key) {
            case 'bio':
                return (
                    <View style={styles.scene}>
                        <Text>{mentor.biography}</Text>
                    </View>
                );
            case 'experience':
                return (
                    <View style={styles.scene}>
                        {mentor.experience.map((exp, index) => (
                            <View key={index}>
                                <Text>{exp.position} at {exp.company} ({exp.duration})</Text>
                            </View>
                        ))}
                    </View>
                );
            case 'projects':
                return (
                    <View style={styles.scene}>
                        {mentor.projects.map((project, index) => (
                            <Text key={index}>{project.title}</Text>
                        ))}
                    </View>
                );
            default:
                return null;
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Image source={{ uri: mentor.avatar }} style={styles.avatar} />
                <Text style={styles.name}>{mentor.name}</Text>
                <Text style={styles.title}>{mentor.title}</Text>
            </View>
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: 300 }} // Adjust based on your layout
                renderTabBar={props => (
                    <TabBar
                        {...props}
                        style={styles.tabBar}
                        indicatorStyle={styles.indicator}
                        labelStyle={styles.label}
                    />
                )}
            />
        </ScrollView>
    );
};

export default MentorDetailScreen;