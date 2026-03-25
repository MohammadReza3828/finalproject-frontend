import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/api";

// login screen for both admin and customer users
export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const { login } = useAuth(); // store user session

  // handle login process
  const handleLogin = async () => {
    if (!username || !password || !role) {
      Alert.alert("Missing Data", "Please fill in all fields.");
      return;
    }

    try {
      // send login request to backend
      const response = await loginUser({
        username: username.trim(),
        password,
        role: role.trim().toLowerCase(),
      });

      // save user data in auth context
      login({
        id: response.id,
        username: response.username,
        role: response.role,
      });

      Alert.alert("Success", "Login successful");

      // redirect based on role (RBAC)
      if (response.role === "admin") {
        router.replace("/tutorials");
      } else {
        router.replace("/customer");
      }
    } catch (error) {
      console.log("Login error:", error);
      Alert.alert("Error", "Invalid username, password, or role");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tutorial App Login</Text>

      {/* username input */}
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />

      {/* password input */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={styles.label}>Login As</Text>

      {/* role selection (admin or customer) */}
      <Picker
        selectedValue={role}
        onValueChange={(itemValue) => setRole(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Customer" value="customer" />
        <Picker.Item label="Admin" value="admin" />
      </Picker>

      {/* login button */}
      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#ffffff",
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  picker: {
    marginBottom: 20,
    backgroundColor: "#f9f9f9",
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});