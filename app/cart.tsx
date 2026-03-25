import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useCart } from "../context/CartContext";

// cart screen showing selected tutorials
export default function CartScreen() {
  const { cart, removeFromCart, getTotalPrice } = useCart(); // get cart data and functions

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart</Text>

      <FlatList
        data={cart} // list of items in cart
        keyExtractor={(item) => item.tutorial.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.tutorial.name}</Text>
            <Text>Price: {item.tutorial.price}</Text>
            <Text>Quantity: {item.quantity}</Text>
            <Text>Total: {Number(item.tutorial.price) * item.quantity}</Text> {/* calculate total per item */}

            {/* remove item from cart */}
            <Pressable
              style={styles.removeButton}
              onPress={() => removeFromCart(item.tutorial.id)}
            >
              <Text style={styles.buttonText}>Remove</Text>
            </Pressable>
          </View>
        )}
        ListEmptyComponent={<Text>Your cart is empty.</Text>} // shown when cart has no items
      />

      {/* display total price of all items */}
      <View style={styles.totalBox}>
        <Text style={styles.totalText}>Total Price: {getTotalPrice()}</Text>
      </View>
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
  card: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  removeButton: {
    marginTop: 10,
    backgroundColor: "#dc3545",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  totalBox: {
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ddd",
    marginTop: 10,
  },
  totalText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});