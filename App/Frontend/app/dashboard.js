import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function Dashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Actions</Text>
        <Text style={styles.cardText}>• View linked elder profiles</Text>
        <Text style={styles.cardText}>• SOS & emergency alerts</Text>
        <Text style={styles.cardText}>• Care activity monitoring</Text>
      </View>

      <Pressable style={styles.logout} onPress={() => router.replace('/')}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 6,
  },
  logout: {
    marginTop: 'auto',
    alignSelf: 'center',
  },
  logoutText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '600',
  },
});
