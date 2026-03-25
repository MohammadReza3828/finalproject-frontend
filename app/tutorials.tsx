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
import { deleteTutorial, getTutorials } from "../services/api";

// admin screen for viewing and managing tutorials
export default function TutorialsScreen() {
  const [tutorials, setTutorials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();

  // load tutorials from backend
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

  // handle delete with confirmation
  const handleDelete = (id: number) => {
    Alert.alert("Delete Tutorial", "Are you sure you want to delete this tutorial?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteTutorial(id); // call API to delete
            loadTutorials(); // refresh list after delete
          } catch (error) {
            console.log("Delete error:", error);
            Alert.alert("Error", "Failed to delete tutorial");
          }
        },
      },
    ]);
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
      <Text style={styles.title}>Tutorial List</Text>

      {/* navigate to add tutorial screen */}
      <Pressable style={styles.topButton} onPress={() => router.push("/add-tutorial")}>
        <Text style={styles.topButtonText}>Add Tutorial</Text>
      </Pressable>

      {/* logout button */}
      <Pressable style={styles.logoutButton} onPress={handleBackToLogin}>
        <Text style={styles.topButtonText}>Back to Login</Text>
      </Pressable>

      <FlatList
        data={tutorials} // list of tutorials
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* display image if exists */}
            {item.image ? (
              <Image
                source={{ uri: item.image }}
                style={styles.image}
                resizeMode="contain"
              />
            ) : null}

            <Text style={styles.name}>{item.name}</Text>

            {/* price and status badges */}
            <View style={styles.badgeRow}>
              <View style={styles.priceBadge}>
                <Text style={styles.badgeText}>Price: {item.price}</Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  item.status === "available"
                    ? styles.availableBadge
                    : styles.unavailableBadge,
                ]}
              >
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>

            <Text style={styles.description}>{item.description}</Text>

            {/* edit and delete buttons */}
            <View style={styles.buttonRow}>
              <Pressable
                style={[styles.button, styles.editButton]}
                onPress={() =>
                  router.push({
                    pathname: "/edit-tutorial",
                    params: {
                      id: item.id.toString(),
                      name: item.name,
                      price: item.price.toString(),
                      status: item.status,
                      description: item.description,
                      image: item.image || "",
                    },
                  })
                }
              >
                <Text style={styles.buttonText}>Edit</Text>
              </Pressable>

              <Pressable
                style={[styles.button, styles.deleteButton]}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </Pressable>
            </View>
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
    marginBottom: 20,
    textAlign: "center",
  },
  topButton: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  logoutButton: {
    backgroundColor: "#dc3545",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  topButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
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
  badgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    marginBottom: 10,
    gap: 10,
  },
  priceBadge: {
    backgroundColor: "#e8f0ff",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  availableBadge: {
    backgroundColor: "#d4edda",
  },
  unavailableBadge: {
    backgroundColor: "#f8d7da",
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#333",
  },
  description: {
    marginTop: 8,
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#007bff",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});