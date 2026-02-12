import { auth } from "./config/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useState } from "react";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!email || !password) {
      alert("Email and password are required");
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const token = await res.user.getIdToken();

      // 🔥 SEND USER DATA TO BACKEND
      await fetch("http://172.20.10.2:5000/api/users", {  // change everytime when you start your device
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          firebaseUid: res.user.uid,
          name: name,
          role: "elder",
        }),
      });

      router.push("/dashboard");

    } catch (error: any) {
      console.log("SIGNUP ERROR:", error.message);
      alert(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <Pressable style={styles.primaryButton} onPress={handleSignup}>
        <Text style={styles.primaryText}>Continue</Text>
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
    fontSize: 26,
    color: "#1CA7A6",
    textAlign: "center",
    marginBottom: 25,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#F3FDFC",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  primaryButton: {
    backgroundColor: "#2ECC71",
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
});
