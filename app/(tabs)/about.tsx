import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function About() {
	return (
		<View style={styles.screen}>
			<Text style={styles.title}>About CodeMaster</Text>
			<Text style={styles.paragraph}>We provide structured learning paths from beginner to advanced with practical projects and community support.</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
	title: { fontSize: 22, fontWeight: '700', marginBottom: 8, color: '#111827' },
	paragraph: { fontSize: 16, color: '#374151', lineHeight: 22 },
});


