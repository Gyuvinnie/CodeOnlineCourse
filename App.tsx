import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerStyle: { backgroundColor: '#2563eb' }, headerTintColor: '#fff', tabBarActiveTintColor: '#2563eb' }}>
        <Tab.Screen name="Courses" component={CoursesScreen} />
        <Tab.Screen name="Pricing" component={PricingScreen} />
        <Tab.Screen name="About" component={AboutScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

function CoursesScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Our Courses</Text>
      <View style={styles.card}><Text style={styles.cardTitle}>Beginner JavaScript</Text><Text>Learn the fundamentals of JavaScript from scratch.</Text></View>
      <View style={styles.card}><Text style={styles.cardTitle}>React for Beginners</Text><Text>Build interactive UIs with React.</Text></View>
      <View style={styles.card}><Text style={styles.cardTitle}>Full-Stack Development</Text><Text>Master frontend and backend development.</Text></View>
    </View>
  );
}

function AboutScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>About CodeMaster</Text>
      <Text style={styles.paragraph}>We provide structured learning paths from beginner to advanced with practical projects and community support.</Text>
    </View>
  );
}

function PricingScreen() {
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
  paragraph: { fontSize: 16, color: '#374151', lineHeight: 22, marginBottom: 12 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  cardEmphasis: { backgroundColor: '#2563eb' },
  cardEmphasisText: { color: '#fff' },
});
