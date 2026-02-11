import React, { useState } from "react";
import { View, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { TextInput, Button, Text, Surface, useTheme } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { auth, FIREBASE_DB } from "../firebase";
import Colors from "../colors";

const LoginScreen = () => {
  const navigation = useNavigation();
  const theme = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const handleLogin = async () => {
    if (!email || !password) return;
    setLoading(true);
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      const user = userCredential.user;

      if (user) {
        const querySnapshot = await FIREBASE_DB.collection("users")
          .where("email", "==", email)
          .get();

        if (!querySnapshot.empty) {
          const docSnap = querySnapshot.docs[0];
          const User = docSnap.data();

          if (User.userType === "investor") {
            navigation.navigate("Main");
          } else {
            navigation.navigate("Upload");
          }
        }
      }
    } catch (error) {
      console.log("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Surface style={styles.surface} elevation={0}>
          <View style={styles.logoContainer}>
            <Image source={require("../assets/logoConnect.png")} style={styles.logo} />
            <Text variant="headlineMedium" style={styles.title}>Connect</Text>
            <Text variant="bodyLarge" style={styles.subtitle}>Empowering your property journey</Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              label="Email"
              mode="outlined"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              left={<TextInput.Icon icon="email-outline" />}
            />
            <TextInput
              label="Password"
              mode="outlined"
              secureTextEntry={secureTextEntry}
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              left={<TextInput.Icon icon="lock-outline" />}
              right={
                <TextInput.Icon
                  icon={secureTextEntry ? "eye-outline" : "eye-off-outline"}
                  onPress={() => setSecureTextEntry(!secureTextEntry)}
                />
              }
            />
          </View>

          <Button
            mode="contained"
            onPress={handleLogin}
            loading={loading}
            style={styles.button}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
          >
            Login
          </Button>

          <Button
            mode="text"
            onPress={() => { }}
            style={styles.forgotPassword}
            labelStyle={styles.forgotPasswordLabel}
          >
            Forgot password?
          </Button>

          <View style={styles.registerContainer}>
            <Text variant="bodyMedium" style={styles.newText}>Are you a new user? </Text>
            <Button
              mode="text"
              compact
              onPress={() => navigation.navigate("RegisterScreen")}
              labelStyle={styles.registerText}
            >
              Register
            </Button>
          </View>
        </Surface>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  surface: {
    padding: 16,
    backgroundColor: Colors.background,
    alignItems: "center",
  },
  logoContainer: {
    marginBottom: 40,
    alignItems: "center",
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    borderRadius: 24,
    marginBottom: 16,
  },
  title: {
    fontWeight: "700",
    color: Colors.text,
  },
  subtitle: {
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: "center",
  },
  inputContainer: {
    width: "100%",
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
    backgroundColor: Colors.card,
    shadowColor: Colors.glow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  button: {
    width: "100%",
    marginTop: 8,
    borderRadius: 12,
    shadowColor: Colors.glow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonContent: {
    height: 56,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: "700",
  },
  forgotPassword: {
    marginTop: 8,
  },
  forgotPasswordLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  registerContainer: {
    flexDirection: "row",
    marginTop: 32,
    alignItems: "center",
  },
  newText: {
    color: Colors.textSecondary,
  },
  registerText: {
    fontWeight: "700",
    color: Colors.primary,
  },
});

export default LoginScreen;
