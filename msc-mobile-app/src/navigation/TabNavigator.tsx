import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import CoursesScreen from '../screens/CoursesScreen';
import ProjectsScreen from '../screens/ProjectsScreen';
import ArticlesScreen from '../screens/ArticlesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { Home, BookOpen, Target, Newspaper, User } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { backgroundColor: 'white' },
          tabBarActiveTintColor: '#0C3C78',
          tabBarInactiveTintColor: 'gray',
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ tabBarLabel: 'Trang chủ', tabBarIcon: ({ color }) => <Home color={color} /> }} 
        />
        <Tab.Screen 
          name="Courses" 
          component={CoursesScreen} 
          options={{ tabBarLabel: 'Khóa học', tabBarIcon: ({ color }) => <BookOpen color={color} /> }} 
        />
        <Tab.Screen 
          name="Projects" 
          component={ProjectsScreen} 
          options={{ tabBarLabel: 'Dự án', tabBarIcon: ({ color }) => <Target color={color} /> }} 
        />
        <Tab.Screen 
          name="Articles" 
          component={ArticlesScreen} 
          options={{ tabBarLabel: 'Chia sẻ', tabBarIcon: ({ color }) => <Newspaper color={color} /> }} 
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ tabBarLabel: 'Tài khoản', tabBarIcon: ({ color }) => <User color={color} /> }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default TabNavigator;