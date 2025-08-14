import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';

export default function Home() {
	const { width } = useWindowDimensions();
	const isSmall = width < 390; // iPhone 13 width is 390pt
	return (
		<View style={[styles.screen, isSmall && styles.screenCompact]}>
			<Text style={[styles.title, isSmall && styles.titleCompact]}>Welcome to CodeMaster</Text>
			<Text style={[styles.paragraph, isSmall && styles.paragraphCompact]}>
				Learn to code from industry experts. Advance your career with our comprehensive programming courses.
			</Text>
			<View style={[styles.card, isSmall && styles.cardCompact]}>
				<Text style={[styles.cardTitle, isSmall && styles.cardTitleCompact]}>Dashboard</Text>
				<Text style={[styles.paragraph, isSmall && styles.paragraphCompact]}>Quick glance at your learning progress.</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
	title: { fontSize: 22, fontWeight: '700', marginBottom: 8, color: '#111827' },
	paragraph: { fontSize: 16, color: '#374151', lineHeight: 22 },
	// Compact tweaks for iPhone 13 width
	screenCompact: { padding: 12 },
	titleCompact: { fontSize: 20 },
	paragraphCompact: { fontSize: 15, lineHeight: 20 },
	card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#e5e7eb', marginTop: 12 },
	cardCompact: { padding: 12 },
	cardTitle: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
	cardTitleCompact: { fontSize: 16 },
});


