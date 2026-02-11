import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
} from "react";
import { View, StyleSheet, Alert } from "react-native";
import { GiftedChat, Bubble, Send, InputToolbar } from "react-native-gifted-chat";
import { auth, FIREBASE_DB, firestore } from "../firebase";
import { useNavigation } from "@react-navigation/native";
import { IconButton, useTheme } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Colors from "../colors";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const navigation = useNavigation();
  const theme = useTheme();

  const onSignOut = () => {
    auth().signOut().catch((error) => console.log("Error logging out: ", error));
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "Community Chat",
      headerRight: () => (
        <IconButton
          icon="logout"
          size={24}
          iconColor={Colors.primary}
          onPress={onSignOut}
        />
      ),
    });
  }, [navigation]);

  useLayoutEffect(() => {
    const unsubscribe = FIREBASE_DB.collection("chats")
      .orderBy("createdAt", "desc")
      .onSnapshot((querySnapshot) => {
        setMessages(
          querySnapshot.docs.map((doc) => ({
            _id: doc.id,
            createdAt: doc.data().createdAt ? doc.data().createdAt.toDate() : new Date(),
            text: doc.data().text,
            user: doc.data().user,
          }))
        );
      });
    return unsubscribe;
  }, []);

  const onSend = useCallback(async (newMessages = []) => {
    const message = newMessages[0];
    if (!message) return;

    const validatedUser = {
      _id: auth()?.currentUser?.email || "unknown_user",
      name: auth()?.currentUser?.displayName || "User",
      avatar: "https://i.pravatar.cc/300",
    };

    setMessages((previousMessages) =>
      GiftedChat.append(previousMessages, [
        { ...message, user: validatedUser, createdAt: new Date() },
      ])
    );

    try {
      await FIREBASE_DB.collection("chats").add({
        text: message.text || " ",
        createdAt: firestore.FieldValue.serverTimestamp(),
        user: validatedUser,
      });
    } catch (error) {
      console.error("Firestore Message Send Error:", error);
      Alert.alert("Error", "Could not send message.");
    }
  }, []);

  const renderBubble = (props) => (
    <Bubble
      {...props}
      wrapperStyle={{
        right: {
          backgroundColor: Colors.primary,
        },
        left: {
          backgroundColor: Colors.lavender,
        },
      }}
      textStyle={{
        right: {
          color: "#fff",
        },
        left: {
          color: Colors.text,
        },
      }}
    />
  );

  const renderSend = (props) => (
    <Send {...props}>
      <View style={styles.sendingContainer}>
        <IconButton icon="send" iconColor={Colors.primary} size={28} />
      </View>
    </Send>
  );

  const renderInputToolbar = (props) => (
    <InputToolbar
      {...props}
      containerStyle={styles.inputToolbar}
      primaryStyle={{ alignItems: 'center' }}
    />
  );

  return (
    <View style={styles.container}>
      <GiftedChat
        messages={messages}
        onSend={(messages) => onSend(messages)}
        user={{
          _id: auth()?.currentUser?.email,
        }}
        renderBubble={renderBubble}
        renderSend={renderSend}
        renderInputToolbar={renderInputToolbar}
        placeholder="Type a message..."
        alwaysShowSend
        scrollToBottom
        scrollToBottomComponent={() => (
          <Icon name="chevron-double-down" size={32} color={Colors.primary} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  sendingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputToolbar: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 4,
    backgroundColor: Colors.card,
  },
});
