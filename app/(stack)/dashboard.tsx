import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Dashboard() {
	return (
		<View style={styles.screen}>
			<Text style={styles.title}>Dashboard</Text>
			<Text>Welcome back!</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
	title: { fontSize: 22, fontWeight: '700', marginBottom: 8, color: '#111827' },
});


