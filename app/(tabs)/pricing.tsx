import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Pricing() {
	return (
		<View style={styles.screen}>
			<Text style={styles.title}>Pricing</Text>
			<View style={styles.card}><Text style={styles.cardTitle}>Basic</Text><Text>$9.99 / month</Text></View>
			<View style={[styles.card, styles.cardEmphasis]}><Text style={[styles.cardTitle, styles.cardEmphasisText]}>Pro</Text><Text style={styles.cardEmphasisText}>$19.99 / month</Text></View>
			<View style={styles.card}><Text style={styles.cardTitle}>Enterprise</Text><Text>$49.99 / month</Text></View>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
	title: { fontSize: 22, fontWeight: '700', marginBottom: 8, color: '#111827' },
	card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 12 },
	cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
	cardEmphasis: { backgroundColor: '#2563eb' },
	cardEmphasisText: { color: '#fff' },
});


