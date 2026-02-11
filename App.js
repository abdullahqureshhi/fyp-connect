import * as React from "react";
import { Provider as PaperProvider, MD3LightTheme, adaptNavigationTheme } from "react-native-paper";
import { NavigationContainer, DefaultTheme as NavigationDefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useState, useEffect } from "react";
import Colors from "./colors";
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import MainScreen from "./screens/MainScreen";
import ProfileEditScreen from "./screens/ProfileEditScreen";
import ChatScreen from "./screens/ChatScreen";
import ChatListScreen from "./screens/ChatListScreen";
import SearchScreen from "./screens/SearchScreen";
import UploadScreen from "./screens/UploadScreen";
import ProjectDetails from "./screens/ProjectDetails";
import MyProjects from "./screens/MyProjects";
import LikedProjects from "./screens/LikedProjects";
import ChatBoxScreen from "./screens/ChatBox";
import ProjectDetailsEnt from "./screens/ProjectDetailsEnt";
import { KeyboardProvider } from "react-native-keyboard-controller";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const ChatStack = createNativeStackNavigator();
const getCurrentUser = async () => {
  const User = auth().currentUser;
  const authUser = firestore().collection("users").doc(User.uid);
  const docSnap = await authUser.get();
  return docSnap.data();
};

function ChatStackScreen() {
  return (
    <ChatStack.Navigator>
      <ChatStack.Screen name="ChatList" component={ChatListScreen} />
      <ChatStack.Screen
        name="Chat"
        component={ChatScreen}
        options={({ route }) => ({ title: route.params.name })}
      />
    </ChatStack.Navigator>
  );
}

function MainTabScreen() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentUser();
      setUser(user);
    };

    fetchUser();
  }, []);

  if (!user || !user.userType) {
    return null;
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Main Screen") {
            iconName = "home";
          } else if (route.name === "Profile") {
            iconName = "account";
          } else if (route.name === "Chat") {
            iconName = "chat";
          } else if (route.name === "Search") {
            iconName = "magnify";
          } else if (route.name === "UploadProject") {
            iconName = "upload";
          } else if (route.name === "Liked") {
            iconName = "heart";
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.gray,
        headerShown: false,
      })}
    >
      {user.userType === "investor" && (
        <Tab.Screen
          name="Main Screen"
          component={MainScreen}
          options={{ headerShown: true, title: "Main Screen" }}
        />
      )}
      {user.userType === "entrepreneur" && (
        <Tab.Screen
          name="UploadProject"
          component={UploadScreen}
          options={{ headerShown: true, title: "Upload Project" }}
        />
      )}
      {user.userType === "investor" && (
        <Tab.Screen
          name="Chat"
          component={ChatBoxScreen}
          options={{ headerShown: true, title: "Chat" }}
        />
      )}
      {user.userType === "investor" && (
        <Tab.Screen
          name="Liked"
          component={LikedProjects}
          options={{ headerShown: true, title: "Liked Projects" }}
        />
      )}
      <Tab.Screen
        name="Profile"
        component={ProfileEditScreen}
        options={{ headerShown: true, title: "My Profile" }}
      />
    </Tab.Navigator>
  );
}

function UploadTabScreen() {
  const [user, setUser] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getCurrentUser();
      setUser(user);
    };

    fetchUser();
  }, []);

  if (!user || !user.userType) {
    return null;
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Main Screen") {
            iconName = "home";
          } else if (route.name === "Profile") {
            iconName = "account";
          } else if (route.name === "Chat") {
            iconName = "chat";
          } else if (route.name === "UploadProject") {
            iconName = "upload";
          } else if (route.name === "Projects") {
            iconName = "briefcase-outline";
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.gray,
        headerShown: false,
      })}
    >
      {user.userType === "investor" && (
        <Tab.Screen
          name="Main Screen"
          component={MainScreen}
          options={{ headerShown: true, title: "Main Screen" }}
        />
      )}
      {user.userType === "entrepreneur" && (
        <Tab.Screen
          name="UploadProject"
          component={UploadScreen}
          options={{ headerShown: true, title: "Upload Project" }}
        />
      )}
      {user.userType === "entrepreneur" && (
        <Tab.Screen
          name="Chat"
          component={ChatBoxScreen}
          options={{ headerShown: true, title: "Chat" }}
        />
      )}
      {user.userType === "investor" && (
        <Tab.Screen
          name="Liked"
          component={LikedProjects}
          options={{ headerShown: true, title: "Liked Projects" }}
        />
      )}
      <Tab.Screen
        name="Projects"
        component={MyProjects}
        options={{ headerShown: true, title: "My Project" }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileEditScreen}
        options={{ headerShown: true, title: "My Profile" }}
      />
    </Tab.Navigator>
  );
}

const { LightTheme, DarkTheme } = adaptNavigationTheme({
  reactNavigationLight: NavigationDefaultTheme,
  reactNavigationDark: NavigationDefaultTheme,
});

const theme = {
  ...MD3LightTheme,
  dark: true,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.primary,
    secondary: Colors.secondary,
    background: Colors.background,
    surface: Colors.card,
    surfaceVariant: Colors.surface,
    onSurface: Colors.text,
    onSurfaceVariant: Colors.textSecondary,
    onBackground: Colors.text,
    outline: Colors.border,
    outlineVariant: Colors.divider,
    elevation: {
      level0: Colors.background,
      level1: Colors.card,
      level2: Colors.surface,
      level3: "#262626",
      level4: "#2D2D2D",
      level5: "#333333",
    },
  },
};

function App() {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (authenticatedUser) => {
      if (authenticatedUser) {
        try {
          const userDoc = await firestore().collection("users").doc(authenticatedUser.uid).get();
          if (userDoc.exists) {
            setUser({ uid: authenticatedUser.uid, ...userDoc.data() });
          } else {
            setUser(authenticatedUser);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setUser(authenticatedUser);
        }
      } else {
        setUser(null);
      }
      setInitializing(false);
    });

    return unsubscribe;
  }, []);

  if (initializing) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <PaperProvider theme={theme}>
          <NavigationContainer
            theme={{
              ...LightTheme,
              colors: {
                ...LightTheme.colors,
                primary: Colors.primary,
                background: Colors.background,
                card: Colors.card,
                text: Colors.text,
                border: Colors.border,
                notification: Colors.primary,
              },
            }}
          >
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              {!user ? (
                <>
                  <Stack.Screen name="Login" component={LoginScreen} />
                  <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
                </>
              ) : (
                <>
                  {user.userType === "investor" ? (
                    <Stack.Screen name="Main" component={MainTabScreen} />
                  ) : (
                    <Stack.Screen name="Upload" component={UploadTabScreen} />
                  )}
                  <Stack.Screen name="ProjectDetails" component={ProjectDetails} />
                  <Stack.Screen name="ProjectDetailsEnt" component={ProjectDetailsEnt} />
                  <Stack.Screen name="ProfileEdit" component={ProfileEditScreen} />
                  <Stack.Screen name="MyProjects" component={MyProjects} />
                  <Stack.Screen name="ChatList" component={ChatListScreen} />
                </>
              )}
            </Stack.Navigator>
          </NavigationContainer>
        </PaperProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}

export default App;
