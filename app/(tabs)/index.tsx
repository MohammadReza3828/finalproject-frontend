import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

// main home screen with navigation to customer and admin features
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tutorial App</Text>

      <Text style={styles.section}>Customer</Text>

      {/* navigate to tutorial list (customer view) */}
      <Pressable
        style={[styles.cardButton, styles.customerButton]}
        onPress={() => router.push("/customer")}
      >
        <Text style={styles.buttonTitle}>Browse Tutorials</Text>
        <Text style={styles.buttonSubtitle}>
          View tutorials and add them to your cart
        </Text>
      </Pressable>

      {/* navigate to cart screen */}
      <Pressable
        style={[styles.cardButton, styles.cartButton]}
        onPress={() => router.push("/cart")}
      >
        <Text style={styles.buttonTitle}>My Cart</Text>
        <Text style={styles.buttonSubtitle}>
          View tutorials added to your cart
        </Text>
      </Pressable>

      <Text style={styles.section}>Admin Panel</Text>

      {/* navigate to admin tutorial management */}
      <Pressable
        style={[styles.cardButton, styles.adminButton]}
        onPress={() => router.push("/tutorials")}
      >
        <Text style={styles.buttonTitle}>Manage Tutorials</Text>
        <Text style={styles.buttonSubtitle}>
          Edit or delete tutorials
        </Text>
      </Pressable>

      {/* navigate to add tutorial form */}
      <Pressable
        style={[styles.cardButton, styles.addButton]}
        onPress={() => router.push("/add-tutorial")}
      >
        <Text style={styles.buttonTitle}>Add Tutorial</Text>
        <Text style={styles.buttonSubtitle}>
          Create a new tutorial
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  section: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 10,
  },

  // reusable button style for navigation cards
  cardButton: {
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
  },

  buttonTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },

  buttonSubtitle: {
    fontSize: 14,
    color: "#fff",
    marginTop: 4,
  },

  // different colors for different sections
  customerButton: {
    backgroundColor: "#007bff",
  },

  cartButton: {
    backgroundColor: "#28a745",
  },

  adminButton: {
    backgroundColor: "#6f42c1",
  },

  addButton: {
    backgroundColor: "#fd7e14",
  },
});