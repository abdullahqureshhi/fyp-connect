import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  Image,
  ScrollView,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import {
  TextInput,
  Button,
  Text,
  Surface,
  useTheme,
  IconButton,
  ProgressBar,
  ActivityIndicator
} from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import RNPickerSelect from "react-native-picker-select";
import MaterialCommunityIcon from "react-native-vector-icons/MaterialCommunityIcons";
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import { launchImageLibrary } from 'react-native-image-picker';
import Colors from "../colors";

// Cloudinary Configuration
const CLOUD_NAME = "do6dogaln";
const UPLOAD_PRESET = "l2xgqxhx"; // Specific preset provided by user
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

const UploadScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const [projectName, setProjectName] = useState("");
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 1,
      selectionLimit: 1,
    });

    if (!result.didCancel && result.assets && result.assets[0]) {
      const asset = result.assets[0];

      setIsUploading(true);
      setUploadProgress(0);

      const formData = new FormData();
      formData.append('file', {
        uri: asset.uri,
        type: asset.type || 'image/jpeg',
        name: asset.fileName || `upload_${Date.now()}.jpg`,
      });
      formData.append('upload_preset', UPLOAD_PRESET);
      formData.append('cloud_name', CLOUD_NAME);

      const xhr = new XMLHttpRequest();
      xhr.open('POST', CLOUDINARY_URL);

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const progress = event.loaded / event.total;
          setUploadProgress(progress);
        }
      };

      xhr.onload = () => {
        setIsUploading(false);
        setUploadProgress(0);
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText);
          setImage(response.secure_url);
        } else {
          console.error("Cloudinary upload failed:", xhr.responseText);
          Alert.alert("Upload Error", "Failed to upload image to Cloudinary.");
        }
      };

      xhr.onerror = () => {
        setIsUploading(false);
        setUploadProgress(0);
        console.error("XHR Error:", xhr.responseText);
        Alert.alert("Error", "A network error occurred during upload.");
      };

      xhr.send(formData);
    }
  };

  const handleUpload = async () => {
    if (!projectName || !description || !category || !budget || !image || !status) {
      return;
    }

    setLoading(true);
    const user = auth().currentUser;
    const docData = {
      name: projectName,
      description: description,
      category: category,
      budget: budget,
      photo: image, // This is now the Cloudinary secure_url
      status: status,
      entrepreneurId: null,
      owner: null,
    };

    try {
      const querySnapshot = await firestore().collection("users").get();
      querySnapshot.forEach((doc) => {
        if (doc.data().email.toLowerCase() === user.email) {
          docData.entrepreneurId = doc.id;
          docData.owner = doc.data().name + " " + doc.data().surname;
        }
      });

      await firestore().collection("project").add(docData);
      setBudget("");
      setCategory("");
      setDescription("");
      setProjectName("");
      setStatus("");
      setImage(null);
      Keyboard.dismiss();
      Alert.alert("Success", "Project launched successfully!");
    } catch (error) {
      console.error("Firestore Upload error:", error);
      Alert.alert("Error", "Could not save project details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <Surface style={styles.content} elevation={0}>
          <Text variant="headlineMedium" style={styles.title}>Project Details</Text>
          <Text variant="bodyLarge" style={styles.subtitle}>Pitch your vision to the world</Text>

          <View style={styles.section}>
            <Text variant="labelLarge" style={styles.label}>Basic Information</Text>
            <TextInput
              label="Project Name"
              mode="outlined"
              value={projectName}
              onChangeText={setProjectName}
              style={styles.input}
              left={<TextInput.Icon icon="briefcase-edit-outline" />}
            />
            <View style={styles.row}>
              <TextInput
                label="Budget"
                mode="outlined"
                value={budget}
                onChangeText={setBudget}
                style={[styles.input, { flex: 0.48 }]}
                keyboardType="numeric"
                left={<TextInput.Icon icon="currency-usd" />}
              />
              <TextInput
                label="Status"
                mode="outlined"
                value={status}
                onChangeText={setStatus}
                style={[styles.input, { flex: 0.48 }]}
                left={<TextInput.Icon icon="list-status" />}
              />
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.labelIconRow}>
              <MaterialCommunityIcon name="tag-outline" size={18} color={theme.colors.primary} />
              <Text variant="labelLarge" style={[styles.label, { marginLeft: 6, marginBottom: 0 }]}>Category</Text>
            </View>
            <Surface style={styles.pickerContainer} elevation={0}>
              <RNPickerSelect
                onValueChange={(value) => setCategory(value)}
                value={category}
                placeholder={{ label: "Select a niche", value: null }}
                style={pickerSelectStyles}
                items={[
                  { label: "IT", value: "Information Technology" },
                  { label: "Health", value: "Health and Medical Technologies" },
                  { label: "Energy", value: "Green Energy and Environmental Technologies" },
                  { label: "EdTech", value: "Educational Technologies" },
                  { label: "Fintech", value: "Financial Technologies (Fintech)" },
                  { label: "Robotics", value: "Automation and Robotics" },
                ]}
              />
            </Surface>
          </View>

          <View style={styles.section}>
            <Text variant="labelLarge" style={styles.label}>Description</Text>
            <TextInput
              label="Tell your project's story..."
              mode="outlined"
              multiline
              numberOfLines={6}
              value={description}
              onChangeText={setDescription}
              style={styles.textArea}
              left={<TextInput.Icon icon="text-box-outline" />}
            />
          </View>

          <View style={styles.section}>
            <Text variant="labelLarge" style={styles.label}>Aesthetics</Text>
            {isUploading && (
              <View style={styles.progressContainer}>
                <Text variant="labelSmall" style={styles.progressText}>
                  Uploading to Cloudinary... {Math.round(uploadProgress * 100)}%
                </Text>
                <ProgressBar progress={uploadProgress} color={theme.colors.primary} style={styles.progressBar} />
              </View>
            )}
            <Surface
              style={[styles.imageUploadButton, image && styles.imageUploaded]}
              elevation={0}
            >
              {image ? (
                <View style={styles.imagePreviewContainer}>
                  <Image source={{ uri: image }} style={styles.imagePreview} />
                  <Button
                    mode="text"
                    onPress={handleImageUpload}
                    compact
                    disabled={isUploading}
                    icon="check-circle"
                  >
                    Change Photo
                  </Button>
                </View>
              ) : (
                <View style={styles.uploadPlaceholder}>
                  {isUploading ? (
                    <ActivityIndicator animating={true} color={theme.colors.primary} />
                  ) : (
                    <IconButton icon="image-plus" size={32} onPress={handleImageUpload} iconColor={theme.colors.primary} />
                  )}
                  <Text variant="labelMedium" style={styles.uploadText}>
                    {isUploading ? "Uploading Securely..." : "Upload Cover Image"}
                  </Text>
                </View>
              )}
            </Surface>
          </View>

          <Button
            mode="contained"
            onPress={handleUpload}
            loading={loading}
            disabled={!projectName || !description || !category || !budget || !image || !status || isUploading}
            icon="rocket-launch"
            style={styles.submitButton}
            contentStyle={styles.submitButtonContent}
            labelStyle={styles.submitButtonLabel}
          >
            Launch Project
          </Button>
        </Surface>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const pickerSelectStyles = {
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    color: Colors.text,
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: Colors.text,
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContainer: {
    paddingVertical: 24,
  },
  content: {
    paddingHorizontal: 24,
    backgroundColor: Colors.background,
  },
  title: {
    fontWeight: "700",
    color: Colors.text,
    marginTop: 20,
  },
  subtitle: {
    color: Colors.textSecondary,
    marginBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 8,
    marginLeft: 4,
  },
  labelIconRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: Colors.card,
    shadowColor: Colors.glow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  textArea: {
    backgroundColor: Colors.card,
    height: 150,
    shadowColor: Colors.glow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  pickerContainer: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressText: {
    color: Colors.primary,
    marginBottom: 4,
    fontWeight: "600",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  imageUploadButton: {
    width: "100%",
    height: 160,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
  },
  imageUploaded: {
    borderStyle: "solid",
    borderColor: Colors.primary,
    backgroundColor: Colors.card,
    shadowColor: Colors.glow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  imagePreviewContainer: {
    alignItems: "center",
    padding: 8,
  },
  imagePreview: {
    width: 120,
    height: 80,
    borderRadius: 12,
    marginBottom: 4,
  },
  uploadPlaceholder: {
    alignItems: "center",
  },
  uploadText: {
    color: Colors.textSecondary,
  },
  submitButton: {
    marginTop: 8,
    borderRadius: 12,
    marginBottom: 40,
    shadowColor: Colors.glow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 10,
  },
  submitButtonContent: {
    height: 56,
  },
  submitButtonLabel: {
    fontSize: 18,
    fontWeight: "700",
  },
});

export default UploadScreen;
