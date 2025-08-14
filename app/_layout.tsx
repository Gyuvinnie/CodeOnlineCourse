import React from 'react';
import { Slot, usePathname, useRouter, Link } from 'expo-router';
import { View, Text, Pressable, StyleSheet, ScrollView, useWindowDimensions, SafeAreaView } from 'react-native';

function Navbar() {
	const router = useRouter();
	const pathname = usePathname();
	const { width } = useWindowDimensions();
	const isCompact = width < 390;

    const NavItem = ({ title, href }: { title: string; href: string }) => (
        <Link href={href} asChild>
            <Pressable style={styles.link} accessibilityRole="button">
                <Text style={[styles.linkText, isCompact && styles.linkTextCompact, pathname === href && styles.linkActive]}>{title}</Text>
            </Pressable>
        </Link>
    );
	return (
		<View style={[styles.navbar, isCompact && styles.navbarCompact]}> 
			<View style={styles.leftControls}>
				<Pressable onPress={() => router.back()} accessibilityRole="button" style={styles.ctrlBtn}>
					<Text style={[styles.ctrlText, isCompact && styles.ctrlTextCompact]}>Back</Text>
				</Pressable>
				<Pressable onPress={() => router.push('/(auth)/login')} accessibilityRole="button" style={styles.ctrlBtn}>
					<Text style={[styles.ctrlText, isCompact && styles.ctrlTextCompact]}>Account</Text>
				</Pressable>
			</View>
			<Pressable onPress={() => router.replace(`${pathname}?r=${Date.now()}`)} accessibilityRole="button">
				<Text style={[styles.brand, isCompact && styles.brandCompact]}>CodeMaster</Text>
			</Pressable>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.linksRow}>
                <NavItem title="Site" href="/site" />
                <NavItem title="Home" href="/home" />
                <NavItem title="Courses" href="/courses" />
                <NavItem title="Pricing" href="/pricing" />
                <NavItem title="About" href="/about" />
				<NavItem title="Dashboard" href="/(stack)/dashboard" />
            </ScrollView>
		</View>
	);
}

export default function RootLayout() {
    const pathname = usePathname();
    const hideNavbar = pathname === '/site';
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: hideNavbar ? '#f8fafc' : '#2563eb' }}>
            {!hideNavbar && (
                <View style={styles.headerContainer}>
                    <Navbar />
                </View>
            )}
            <View style={{ flex: 1, backgroundColor: '#f8fafc' }}>
                <Slot />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
	headerContainer: { backgroundColor: '#2563eb' },
	navbar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
	navbarCompact: { paddingVertical: 6 },
	brand: { color: '#fff', fontSize: 18, fontWeight: '800', marginRight: 12 },
	brandCompact: { fontSize: 16 },
	linksRow: { alignItems: 'center' },
	link: { marginRight: 12 },
	linkText: { color: '#e5e7eb', fontWeight: '600', fontSize: 14 },
	linkTextCompact: { fontSize: 12 },
	linkActive: { color: '#fff', textDecorationLine: 'underline' },
	leftControls: { flexDirection: 'row', marginRight: 12, gap: 8 },
	ctrlBtn: { paddingVertical: 4, paddingHorizontal: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.6)', borderRadius: 6 },
	ctrlText: { color: '#fff', fontWeight: '700', fontSize: 12 },
	ctrlTextCompact: { fontSize: 11 },
});


