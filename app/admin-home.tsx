import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";

// admin home screen after login
export default function AdminHomeScreen() {
  const { user, logout } = useAuth(); // get current user and logout function

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Panel</Text>
      <Text style={styles.subtitle}>Welcome, {user?.username}</Text> {/* show logged-in username */}

      {/* navigate to tutorial management */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/tutorials")}
      >
        <Text style={styles.buttonText}>Manage Tutorials</Text>
      </Pressable>

      {/* navigate to add tutorial screen */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/add-tutorial")}
      >
        <Text style={styles.buttonText}>Add Tutorial</Text>
      </Pressable>

      {/* logout and return to login screen */}
      <Pressable
        style={[styles.button, styles.logoutButton]}
        onPress={() => {
          logout(); // clear user session
          router.replace("/"); // redirect to login
        }}
      >
        <Text style={styles.buttonText}>Back to Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#6f42c1",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  logoutButton: {
    backgroundColor: "#dc3545", // different color for logout action
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});