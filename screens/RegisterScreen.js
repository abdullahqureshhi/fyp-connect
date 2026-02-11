import React, { useState } from "react";
import { View, StyleSheet, Image, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { TextInput, Button, Text, Surface, SegmentedButtons, useTheme } from "react-native-paper";
import { auth, FIREBASE_DB } from "../firebase";
import Colors from "../colors";

const RegisterScreen = ({ navigation }) => {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [surname, setSurname] = useState("");
  const [userType, setUserType] = useState("investor");
  const [loading, setLoading] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const handleRegister = async () => {
    if (!name || !surname || !email || !password) return;
    setLoading(true);
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(
        email,
        password
      );
      const user = userCredential.user;

      await FIREBASE_DB.collection("users").doc(user.uid).set({
        name: name,
        surname: surname,
        email: email,
        password: password,
        userType: userType,
      });

      const initialRoute = userType === "investor" ? "Main" : "Upload";
      navigation.reset({
        index: 0,
        routes: [{ name: initialRoute }],
      });
    } catch (error) {
      console.error("Registration Failed", `${error.code}: ${error.message}`);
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
            <Text variant="headlineSmall" style={styles.title}>Join InvestConnect</Text>
            <Text variant="bodyMedium" style={styles.subtitle}>Start your investment journey today</Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              label="First Name"
              mode="outlined"
              value={name}
              onChangeText={setName}
              style={styles.input}
              left={<TextInput.Icon icon="account-outline" />}
            />
            <TextInput
              label="Last Name"
              mode="outlined"
              value={surname}
              onChangeText={setSurname}
              style={styles.input}
              left={<TextInput.Icon icon="account-outline" />}
            />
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
              value={password}
              secureTextEntry={secureTextEntry}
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

          <Text variant="labelLarge" style={styles.sectionTitle}>I am an:</Text>
          <SegmentedButtons
            value={userType}
            onValueChange={setUserType}
            style={styles.segmentedButtons}
            buttons={[
              {
                value: "investor",
                label: "Investor",
                icon: "trending-up",
              },
              {
                value: "entrepreneur",
                label: "Entrepreneur",
                icon: "lightbulb-on",
              },
            ]}
          />

          <Button
            mode="contained"
            onPress={handleRegister}
            loading={loading}
            style={styles.button}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
          >
            Create Account
          </Button>

          <View style={styles.loginContainer}>
            <Text variant="bodyMedium" style={styles.alreadyText}>Already have an account? </Text>
            <Button
              mode="text"
              compact
              onPress={() => navigation.navigate("Login")}
              labelStyle={styles.loginText}
            >
              Login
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
    padding: 24,
    justifyContent: "center",
  },
  surface: {
    backgroundColor: Colors.background,
    alignItems: "center",
  },
  logoContainer: {
    marginBottom: 32,
    alignItems: "center",
  },
  logo: {
    width: 80,
    height: 80,
    resizeMode: "contain",
    borderRadius: 20,
    marginBottom: 16,
  },
  title: {
    fontWeight: "700",
    color: Colors.text,
  },
  subtitle: {
    color: Colors.textSecondary,
    marginTop: 4,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
    backgroundColor: Colors.card,
    shadowColor: Colors.glow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    alignSelf: "flex-start",
    color: Colors.text,
    marginBottom: 8,
    marginLeft: 4,
  },
  segmentedButtons: {
    width: "100%",
    marginBottom: 24,
  },
  button: {
    width: "100%",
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
  loginContainer: {
    flexDirection: "row",
    marginTop: 24,
    alignItems: "center",
  },
  alreadyText: {
    color: Colors.textSecondary,
  },
  loginText: {
    fontWeight: "700",
    color: Colors.primary,
  },
});

export default RegisterScreen;
