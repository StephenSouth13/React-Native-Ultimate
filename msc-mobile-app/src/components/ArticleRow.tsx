import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface ArticleRowProps {
    thumbnail: string;
    category: string;
    title: string;
    author: string;
    publicationDate: string;
}

const ArticleRow: React.FC<ArticleRowProps> = ({ thumbnail, category, title, author, publicationDate }) => {
    return (
        <View style={styles.container}>
            <Image source={{ uri: thumbnail }} style={styles.thumbnail} />
            <View style={styles.content}>
                <Text style={styles.category}>{category}</Text>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.author}>{author}</Text>
                <Text style={styles.date}>{publicationDate}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    thumbnail: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 10,
    },
    content: {
        flex: 1,
    },
    category: {
        fontSize: 12,
        color: '#888',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    author: {
        fontSize: 14,
        color: '#555',
    },
    date: {
        fontSize: 12,
        color: '#aaa',
    },
});

export default ArticleRow;