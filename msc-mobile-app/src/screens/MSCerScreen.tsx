import React from 'react';
import { View, Text, FlatList } from 'react-native';
import ProfileCard from '../components/ProfileCard';

const MSCerScreen = () => {
  const mscers = [
    // Mock data for MSCer members
    { id: '1', name: 'Nguyễn Văn A', title: 'Software Engineer', avatar: 'path/to/avatar1.png' },
    { id: '2', name: 'Trần Thị B', title: 'Product Manager', avatar: 'path/to/avatar2.png' },
    { id: '3', name: 'Lê Văn C', title: 'UX Designer', avatar: 'path/to/avatar3.png' },
    // Add more members as needed
  ];

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Thành viên MSCer</Text>
      <FlatList
        data={mscers}
        renderItem={({ item }) => (
          <ProfileCard
            name={item.name}
            title={item.title}
            avatar={item.avatar}
            onPress={() => {/* Navigate to MSCerDetailScreen with item.id */}}
          />
        )}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
      />
    </View>
  );
};

export default MSCerScreen;