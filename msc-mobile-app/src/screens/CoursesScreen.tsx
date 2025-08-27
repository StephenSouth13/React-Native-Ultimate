/**
 * @file src/screens/CoursesScreen.tsx
 * @context Replicates the main "Khóa học" (Courses) page.
 * @description A screen that lists available courses in a visually appealing way.
 *
 * @features:
 * 1. **Page Title:** "Khóa học".
 * 2. **Course List:** A grid or list layout displaying available courses.
 * 3. **CourseCard Component:** Use a reusable card component that shows the course title, description, and a button to view more details.
 */

import React from 'react';
import { View, Text, FlatList } from 'react-native';
import CourseCard from '../components/CourseCard'; // Assuming CourseCard is created similarly to ProfileCard

const coursesData = [
  { id: '1', title: 'Khóa học 1', description: 'Mô tả khóa học 1' },
  { id: '2', title: 'Khóa học 2', description: 'Mô tả khóa học 2' },
  { id: '3', title: 'Khóa học 3', description: 'Mô tả khóa học 3' },
  // Add more courses as needed
];

const CoursesScreen = () => {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Khóa học</Text>
      <FlatList
        data={coursesData}
        renderItem={({ item }) => (
          <CourseCard title={item.title} description={item.description} />
        )}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default CoursesScreen;