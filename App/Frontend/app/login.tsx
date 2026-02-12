import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./config/firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Email and password are required");
      return;
    }

    try {
      const res = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Optional: get token (useful later for protected APIs)
      const token = await res.user.getIdToken();
      console.log("LOGIN TOKEN:", token);

      router.push("/dashboard");

    } catch (error: any) {
      console.log("LOGIN ERROR:", error.message);
      alert("Invalid email or password");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CareEase</Text>
      <Text style={styles.subtitle}>Elder Care, Simplified</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Pressable style={styles.primaryButton} onPress={handleLogin}>
        <Text style={styles.primaryText}>Login</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/signup")}>
        <Text style={styles.link}>New user? Create account</Text>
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
    fontSize: 34,
    fontWeight: "bold",
    color: "#1CA7A6",
    textAlign: "center",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 35,
    color: "#666",
  },

  input: {
    backgroundColor: "#F3FDFC",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  primaryButton: {
    backgroundColor: "#1CA7A6",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },

  primaryText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },

  link: {
    textAlign: "center",
    marginTop: 18,
    color: "#2ECC71",
    fontSize: 14,
  },
});
