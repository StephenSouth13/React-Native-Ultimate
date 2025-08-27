/**
 * @file src/screens/ProfileScreen.tsx
 * @context Allows users to view and edit their profile information.
 * @description A screen that presents the user's profile details and provides options to update them.
 *
 * @features:
 * 1. **Profile Header:** Displays the user's avatar, name, and email.
 * 2. **Editable Fields:** Input fields for updating the user's name, email, and password.
 * 3. **Save Button:** A button to save changes, styled with the primary brand accent color.
 * 4. **Logout Button:** A button to log out the user, styled consistently with the app's design.
 *
 * @style: Clean and user-friendly layout, ensuring easy navigation and interaction.
 */

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const ProfileScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSave = () => {
        // Logic to save the updated profile information
    };

    const handleLogout = () => {
        // Logic to log out the user
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Profile</Text>
            <View style={styles.profileInfo}>
                <TextInput
                    style={styles.input}
                    placeholder="Name"
                    value={name}
                    onChangeText={setName}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
            </View>
            <Button title="Save Changes" onPress={handleSave} color="#0C3C78" />
            <Button title="Logout" onPress={handleLogout} color="#FF5733" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    profileInfo: {
        marginBottom: 20,
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
});

export default ProfileScreen;