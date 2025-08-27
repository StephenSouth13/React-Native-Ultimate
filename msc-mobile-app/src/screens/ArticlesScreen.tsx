import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ArticleRow from '../components/ArticleRow';

const ArticlesScreen = () => {
  const articles = [
    // Mock data for articles
    {
      id: '1',
      title: 'Understanding React Native',
      author: 'John Doe',
      date: '2023-01-01',
      category: 'Development',
      thumbnail: 'https://example.com/image1.jpg',
    },
    {
      id: '2',
      title: 'Getting Started with TypeScript',
      author: 'Jane Smith',
      date: '2023-02-15',
      category: 'Programming',
      thumbnail: 'https://example.com/image2.jpg',
    },
    // Add more articles as needed
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Góc nhìn & Chia sẻ</Text>
      <FlatList
        data={articles}
        renderItem={({ item }) => (
          <ArticleRow
            title={item.title}
            author={item.author}
            date={item.date}
            category={item.category}
            thumbnail={item.thumbnail}
          />
        )}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
});

export default ArticlesScreen;