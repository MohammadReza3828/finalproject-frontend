import { Picker } from "@react-native-picker/picker";
import * as ImageManipulator from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";
import { createTutorial, uploadImage } from "../services/api";

// screen used by admin to add a new tutorial
export default function AddTutorialScreen() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("available");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);

  // pick image from gallery and upload it to the backend
  const pickAndUploadImage = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert("Permission needed", "Please allow access to your photos.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"] as any,
        allowsEditing: true,
        quality: 1,
      });

      if (result.canceled) return;

      const selectedImage = result.assets[0];

      // resize and compress the image before uploading
      const manipulatedImage = await ImageManipulator.manipulateAsync(
        selectedImage.uri,
        [{ resize: { width: 800 } }],
        {
          compress: 0.6,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );

      setUploading(true);

      const imageTitle = `tutorial_${Date.now()}`;
      const uploadResult = await uploadImage(manipulatedImage.uri, imageTitle);

      // save returned image URL to use when creating the tutorial
      setImage(uploadResult.imageUrl);

      Alert.alert("Success", "Image uploaded successfully");
    } catch (error) {
      console.log("Image upload error:", error);
      Alert.alert("Error", "Failed to pick or upload image");
    } finally {
      setUploading(false);
    }
  };

  // send tutorial details to backend
  const handleAddTutorial = async () => {
    if (!name || !price || !status || !description) {
      Alert.alert("Missing Data", "Please fill in all required fields.");
      return;
    }

    try {
      await createTutorial({
        name,
        price: Number(price),
        status,
        description,
        image,
      });

      Alert.alert("Success", "Tutorial added successfully");

      // clear form after successful submission
      setName("");
      setPrice("");
      setStatus("available");
      setDescription("");
      setImage("");
    } catch (error) {
      console.log("Create tutorial error:", error);
      Alert.alert("Error", "Failed to add tutorial");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Tutorial</Text>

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

      // button to choose and upload image
      <Pressable style={styles.imageButton} onPress={pickAndUploadImage}>
        <Text style={styles.buttonText}>
          {uploading ? "Uploading..." : "Pick and Upload Image"}
        </Text>
      </Pressable>

      // preview image after upload
      {image ? <Image source={{ uri: image }} style={styles.preview} /> : null}

      // button to submit tutorial data
      <Pressable style={styles.button} onPress={handleAddTutorial}>
        <Text style={styles.buttonText}>Add Tutorial</Text>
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
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  imageButton: {
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  preview: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
    resizeMode: "cover",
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