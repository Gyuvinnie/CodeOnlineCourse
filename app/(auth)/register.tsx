import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

export default function Register() {
	return (
		<View style={styles.screen}>
			<Text style={styles.title}>Register</Text>
			<TextInput style={styles.input} placeholder="Full name" />
			<TextInput style={styles.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" />
			<TextInput style={styles.input} placeholder="Password" secureTextEntry />
			<TouchableOpacity style={styles.button}><Text style={styles.buttonText}>Create account</Text></TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
	title: { fontSize: 22, fontWeight: '700', marginBottom: 16, color: '#111827' },
	input: { backgroundColor: '#fff', borderRadius: 8, padding: 12, borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 12 },
	button: { backgroundColor: '#2563eb', borderRadius: 8, padding: 12, alignItems: 'center' },
	buttonText: { color: '#fff', fontWeight: '700' },
});


