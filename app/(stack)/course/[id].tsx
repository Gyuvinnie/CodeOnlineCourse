import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function CourseDetail() {
	const { id } = useLocalSearchParams<{ id: string }>();
	return (
		<View style={styles.screen}>
			<Text style={styles.title}>Course Detail</Text>
			<Text>Course ID: {id}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
	title: { fontSize: 22, fontWeight: '700', marginBottom: 8, color: '#111827' },
});


