import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../context/AuthContext";

// customer home screen after login
export default function CustomerHomeScreen() {
  const { user, logout } = useAuth(); // get logged-in user and logout function

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Home</Text>
      <Text style={styles.subtitle}>Welcome {user?.username}</Text> {/* display username */}

      {/* navigate to tutorial browsing screen */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/customer")}
      >
        <Text style={styles.buttonText}>Browse Tutorials</Text>
      </Pressable>

      {/* navigate to cart screen */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/cart")}
      >
        <Text style={styles.buttonText}>My Cart</Text>
      </Pressable>

      {/* logout and return to login */}
      <Pressable
        style={[styles.button, styles.logout]}
        onPress={() => {
          logout(); // clear session
          router.replace("/"); // go back to login screen
        }}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: "center",
  },
  logout: {
    backgroundColor: "#dc3545", // different color for logout action
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});