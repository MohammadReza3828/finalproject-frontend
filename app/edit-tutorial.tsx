import { Picker } from "@react-native-picker/picker";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import { updateTutorial } from "../services/api";

// screen for editing an existing tutorial
export default function EditTutorialScreen() {
  const params = useLocalSearchParams(); // get data passed from previous screen

  // pre-fill form with existing tutorial data
  const [name, setName] = useState((params.name as string) || "");
  const [price, setPrice] = useState((params.price as string) || "");
  const [status, setStatus] = useState((params.status as string) || "available");
  const [description, setDescription] = useState(
    (params.description as string) || ""
  );
  const [image, setImage] = useState((params.image as string) || "");

  // send updated tutorial data to backend
  const handleUpdateTutorial = async () => {
    try {
      await updateTutorial(Number(params.id), {
        name,
        price: Number(price),
        status,
        description,
        image,
      });

      Alert.alert("Success", "Tutorial updated successfully");
      router.back(); // go back after update
    } catch (error) {
      console.log("Update tutorial error:", error);
      Alert.alert("Error", "Failed to update tutorial");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Edit Tutorial</Text>

      {/* input fields with existing values */}
      <TextInput
        style={styles.input}
        placeholder="Tutorial Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Status</Text>
      <Picker
        selectedValue={status}
        onValueChange={(itemValue) => setStatus(itemValue)}
        style={styles.picker}
      >
        <Picker.Item label="Available" value="available" />
        <Picker.Item label="Unavailable" value="unavailable" />
      </Picker>

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      {/* image URL can be edited manually */}
      <TextInput
        style={styles.input}
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
      />

      {/* submit updated data */}
      <Pressable style={styles.button} onPress={handleUpdateTutorial}>
        <Text style={styles.buttonText}>Update Tutorial</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#ffffff",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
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
    marginBottom: 5,
    fontWeight: "bold",
  },
  picker: {
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});