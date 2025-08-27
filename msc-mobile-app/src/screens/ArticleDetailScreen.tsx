import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { styles } from './styles'; // Assuming you have a styles file for styling

const ArticleDetailScreen = ({ route }) => {
    const { article } = route.params; // Assuming article data is passed through navigation

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: article.image }} style={styles.image} />
            <Text style={styles.title}>{article.title}</Text>
            <Text style={styles.author}>{`By ${article.author} | ${article.date}`}</Text>
            <Text style={styles.content}>{article.content}</Text>
            <Text style={styles.relatedTitle}>Bài viết liên quan</Text>
            {/* Render related articles here */}
        </ScrollView>
    );
};

export default ArticleDetailScreen;