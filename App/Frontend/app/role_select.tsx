import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function RoleSelect() {
  const handleSelect = (role: string) => {
    router.push({
      pathname: "/dashboard",
      params: { role },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Who are you?</Text>

      <Pressable style={styles.card} onPress={() => handleSelect("elder")}>
        <Text style={styles.cardTitle}>Elder</Text>
        <Text style={styles.cardText}>Simple reminders & SOS</Text>
      </Pressable>

      <Pressable style={styles.card} onPress={() => handleSelect("caregiver")}>
        <Text style={styles.cardTitle}>Caregiver</Text>
        <Text style={styles.cardText}>Track & manage care</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#F3FDFC",
    padding: 22,
    borderRadius: 16,
    marginBottom: 20,
    borderLeftWidth: 6,
    borderLeftColor: "#1CA7A6",
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  cardText: {
    color: "#666",
    marginTop: 6,
  },
});
