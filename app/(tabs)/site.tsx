import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import Constants from 'expo-constants';

function getHostFromExpo(): string | null {
	const hostUri = (Constants as any)?.expoConfig?.hostUri as string | undefined;
	if (!hostUri) return null;
	const host = hostUri.split(':')[0];
	return host || null;
}

export default function Site() {
	const [url, setUrl] = React.useState<string | null>(null);

	React.useEffect(() => {
		const explicit = (Constants as any)?.expoConfig?.extra?.WEBSITE_URL as string | undefined;
		if (explicit) {
			setUrl(explicit);
			return;
		}
		const host = getHostFromExpo();
		if (host) {
			// Vite default port from your dev run was 5174
			setUrl(`http://${host}:5174/`);
		}
	}, []);

	if (!url) {
		return (
			<View style={styles.center}>
				<ActivityIndicator />
				<Text style={styles.note}>Starting… Ensure the web server runs with --host.</Text>
			</View>
		);
	}

	return (
		<WebView
			source={{ uri: url }}
			startInLoadingState
			renderLoading={() => (
				<View style={styles.center}><ActivityIndicator /></View>
			)}
			allowsBackForwardNavigationGestures
			allowsInlineMediaPlayback
			setSupportMultipleWindows={false}
		/>
	);
}

const styles = StyleSheet.create({
	center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
	note: { marginTop: 8, color: '#555' },
});


