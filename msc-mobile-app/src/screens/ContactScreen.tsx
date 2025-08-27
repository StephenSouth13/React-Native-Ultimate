import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

const ContactScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Liên hệ</Text>
            <View style={styles.contactInfo}>
                <Text style={styles.contactItem}>📞 Hotline: 123-456-789</Text>
                <Text style={styles.contactItem}>✉️ Email: contact@msc.com</Text>
                <Text style={styles.contactItem}>📍 Địa chỉ: 123 MSC Street, City</Text>
            </View>
            <MapView
                style={styles.map}
                initialRegion={{
                    latitude: 10.7769,
                    longitude: 106.6959,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
            >
                <Marker coordinate={{ latitude: 10.7769, longitude: 106.6959 }} title="MSC Location" />
            </MapView>
            <View style={styles.form}>
                <TextInput style={styles.input} placeholder="Họ và tên" />
                <TextInput style={styles.input} placeholder="Email" />
                <TextInput style={styles.input} placeholder="Số điện thoại" />
                <TextInput style={styles.input} placeholder="Nội dung" multiline />
                <Button title="Gửi tin nhắn" color="#0C3C78" onPress={() => {}} />
            </View>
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
    contactInfo: {
        marginBottom: 16,
    },
    contactItem: {
        fontSize: 16,
        marginVertical: 4,
    },
    map: {
        width: '100%',
        height: 200,
        marginBottom: 16,
    },
    form: {
        marginTop: 16,
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 12,
        paddingHorizontal: 8,
    },
});

export default ContactScreen;