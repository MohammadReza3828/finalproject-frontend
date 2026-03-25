import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { getTutorials } from "../services/api";

// customer screen to browse tutorials and add them to cart
export default function CustomerScreen() {
  const [tutorials, setTutorials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); // cart function
  const { logout } = useAuth(); // logout function

  // load tutorials from backend API
  const loadTutorials = async () => {
    try {
      const data = await getTutorials();
      setTutorials(data);
    } catch (error) {
      console.log("Error loading tutorials:", error);
    } finally {
      setLoading(false);
    }
  };

  // fetch data when screen loads
  useEffect(() => {
    loadTutorials();
  }, []);

  // add tutorial to cart (only if available)
  const handleAddToCart = (tutorial: any) => {
    if (tutorial.status !== "available") {
      Alert.alert("Unavailable", "This tutorial is not available.");
      return;
    }

    addToCart(tutorial);
    Alert.alert("Success", `${tutorial.name} added to cart`);
  };

  // logout and go back to login screen
  const handleBackToLogin = () => {
    logout();
    router.replace("/");
  };

  // show loading message while fetching data
  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading tutorials...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customer Tutorials</Text>

      {/* navigate to cart */}
      <Pressable style={styles.cartButton} onPress={() => router.push("/cart")}>
        <Text style={styles.cartButtonText}>Go to Cart</Text>
      </Pressable>

      {/* logout button */}
      <Pressable style={styles.logoutButton} onPress={handleBackToLogin}>
        <Text style={styles.logoutButtonText}>Back to Login</Text>
      </Pressable>

      <FlatList
        data={tutorials} // list of tutorials from backend
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* display tutorial image if available */}
            {item.image ? (
              <Image
                source={{ uri: item.image }}
                style={styles.image}
                resizeMode="contain"
              />
            ) : null}

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>Price: {item.price}</Text>
            <Text style={styles.status}>Status: {item.status}</Text>
            <Text style={styles.description}>{item.description}</Text>

            {/* add to cart button */}
            <Pressable
              style={[
                styles.addButton,
                item.status !== "available" && styles.disabledButton,
              ]}
              onPress={() => handleAddToCart(item)}
            >
              <Text style={styles.buttonText}>
                {item.status === "available" ? "Add to Cart" : "Sold Out"}
              </Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={<Text>No tutorials found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  cartButton: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  cartButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  logoutButton: {
    backgroundColor: "#dc3545",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  logoutButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#f5f5f5",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  price: {
    fontSize: 16,
    marginTop: 5,
  },
  status: {
    marginTop: 5,
  },
  description: {
    marginTop: 8,
    marginBottom: 15,
  },
  addButton: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#999999", // greyed out if not available
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});