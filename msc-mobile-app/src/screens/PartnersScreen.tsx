/**
 * @file src/screens/PartnersScreen.tsx
 * @context Replicates the "Đồng hành" (Partners) page.
 * @description A screen to showcase and acknowledge MSC's partners.
 *
 * @features:
 * 1. **Page Title:** "Đối tác Đồng hành".
 * 2. **Partner Logos Grid:** A clean grid layout displaying the logos of partner companies.
 * 3. **Tappable Logos:** Each logo should be tappable, potentially opening a modal with a brief description of the partnership or linking to the partner's website.
 * @style: Professional and clean. The focus is on the logos. Ensure they are displayed clearly with adequate spacing.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const partners = [
    { id: 1, name: 'Partner 1', logo: require('../assets/logos/partner1.png'), link: 'https://partner1.com' },
    { id: 2, name: 'Partner 2', logo: require('../assets/logos/partner2.png'), link: 'https://partner2.com' },
    { id: 3, name: 'Partner 3', logo: require('../assets/logos/partner3.png'), link: 'https://partner3.com' },
    // Add more partners as needed
];

const PartnersScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Đối tác Đồng hành</Text>
            <ScrollView contentContainerStyle={styles.grid}>
                {partners.map(partner => (
                    <TouchableOpacity key={partner.id} onPress={() => Linking.openURL(partner.link)} style={styles.partnerCard}>
                        <Image source={partner.logo} style={styles.logo} />
                    </TouchableOpacity>
                ))}
            </ScrollView>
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
        textAlign: 'center',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    partnerCard: {
        width: '48%',
        marginBottom: 16,
        alignItems: 'center',
    },
    logo: {
        width: '100%',
        height: 100,
        resizeMode: 'contain',
    },
});

export default PartnersScreen;