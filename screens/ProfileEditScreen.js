import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Avatar, Button, TextInput, Text, Surface, useTheme, ActivityIndicator } from 'react-native-paper';
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import Colors from '../colors';

const ProfileEditScreen = ({ navigation }) => {
  const theme = useTheme();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const user = auth().currentUser;

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!user) return;
        const docSnap = await firestore().collection("users").doc(user.uid).get();
        if (docSnap.exists) {
          const userData = docSnap.data();
          setName(userData.name || '');
          setSurname(userData.surname || '');
          setEmail(userData.email || '');
        }
      } catch (error) {
        console.log("Error in fetchData", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleUpdate = async () => {
    if (!name || !surname) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setUpdating(true);
    try {
      await firestore().collection('users').doc(user.uid).update({
        name,
        surname,
      });
      Alert.alert('Success', 'Profile updated successfully');
      navigation.goBack();
    } catch (error) {
      console.error('Update error:', error);
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await auth().signOut();
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (error) {
      console.log('Error signing out: ', error.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Surface style={styles.surface} elevation={0}>
          <View style={styles.avatarContainer}>
            <Avatar.Text
              size={100}
              label={`${name.charAt(0)}${surname.charAt(0)}`.toUpperCase()}
              style={styles.avatar}
            />
            <Text variant="headlineSmall" style={styles.userName}>{name} {surname}</Text>
            <Text variant="bodyMedium" style={styles.userEmail}>{email}</Text>
          </View>

          <View style={styles.form}>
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
              disabled
              style={styles.input}
              left={<TextInput.Icon icon="email-outline" />}
            />
          </View>

          <Button
            mode="contained"
            onPress={handleUpdate}
            loading={updating}
            style={styles.button}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
          >
            Save Changes
          </Button>

          <Button
            mode="outlined"
            onPress={handleSignOut}
            style={[styles.button, styles.signOutButton]}
            textColor="#ff5252"
          >
            Sign Out
          </Button>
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
  },
  surface: {
    backgroundColor: Colors.background,
    alignItems: 'center',
    width: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  avatar: {
    backgroundColor: Colors.lavender,
    marginBottom: 16,
  },
  userName: {
    fontWeight: '700',
    color: Colors.text,
  },
  userEmail: {
    color: '#64748b',
    marginTop: 4,
  },
  form: {
    width: '100%',
    marginBottom: 32,
  },
  input: {
    marginBottom: 16,
    backgroundColor: Colors.card,
  },
  button: {
    width: '100%',
    borderRadius: 12,
    marginBottom: 12,
  },
  buttonContent: {
    height: 56,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
  signOutButton: {
    borderColor: '#ff5252',
    marginTop: 20,
  },
});

export default ProfileEditScreen;
