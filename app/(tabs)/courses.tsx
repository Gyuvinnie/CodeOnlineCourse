import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Courses() {
	return (
		<View style={styles.screen}>
			<Text style={styles.title}>Our Courses</Text>
			<View style={styles.card}><Text style={styles.cardTitle}>Beginner JavaScript</Text><Text>Learn the fundamentals of JavaScript from scratch.</Text></View>
			<View style={styles.card}><Text style={styles.cardTitle}>React for Beginners</Text><Text>Build interactive UIs with React.</Text></View>
			<View style={styles.card}><Text style={styles.cardTitle}>Full-Stack Development</Text><Text>Master frontend and backend development.</Text></View>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
	title: { fontSize: 22, fontWeight: '700', marginBottom: 8, color: '#111827' },
	card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 12 },
	cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
});


