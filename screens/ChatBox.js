import React, { useState, useEffect } from "react";
import {
  View,
  FlatList,
  StyleSheet,
} from "react-native";
import {
  List,
  Surface,
  Text,
  Avatar,
  ActivityIndicator,
  useTheme,
  Divider
} from "react-native-paper";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import Colors from "../colors";

const ChatBoxScreen = ({ navigation }) => {
  const [list, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  const handlePressChat = (chat) => {
    navigation.navigate("ChatList", { email: chat.email.toLowerCase() });
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const user = auth().currentUser;
        if (!user) return;

        const usersSnapshot = await firestore().collection("users").get();
        const allUsers = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        const querySnapshot = await firestore().collection("chats")
          .where("receiverId", "==", user.email)
          .get();

        const senderQuerySnapshot = await firestore().collection("chats")
          .where("senderId", "==", user.email)
          .get();

        const combinedDocs = [...querySnapshot.docs, ...senderQuerySnapshot.docs];
        const chatList = [];
        const seenEmails = new Set();

        combinedDocs.forEach((doc) => {
          const chatData = doc.data();
          const otherUserEmail = user.email === chatData.senderId ? chatData.receiverId : chatData.senderId;

          if (otherUserEmail && !seenEmails.has(otherUserEmail.toLowerCase())) {
            const matchedUser = allUsers.find(u => u.email?.toLowerCase() === otherUserEmail.toLowerCase());
            if (matchedUser) {
              chatList.push(matchedUser);
              seenEmails.add(otherUserEmail.toLowerCase());
            }
          }
        });

        setChats(chatList);
      } catch (error) {
        console.error("Error fetching chats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderItem = ({ item }) => (
    <List.Item
      title={`${item.name} ${item.surname}`}
      description={item.email}
      left={props => (
        <Avatar.Text
          {...props}
          size={50}
          label={`${item.name?.[0] || ''}${item.surname?.[0] || ''}`.toUpperCase()}
          style={styles.avatar}
        />
      )}
      right={props => <List.Icon {...props} icon="chevron-right" />}
      onPress={() => handlePressChat(item)}
      style={styles.listItem}
      titleStyle={styles.listTitle}
    />
  );

  return (
    <View style={styles.container}>
      <Surface style={styles.header} elevation={1}>
        <Text variant="headlineSmall" style={styles.headerTitle}>Messages</Text>
      </Surface>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator animating={true} color={Colors.primary} size="large" />
        </View>
      ) : list.length === 0 ? (
        <View style={styles.centerContainer}>
          <Avatar.Icon size={80} icon="message-outline" style={styles.emptyIcon} color={Colors.muted} />
          <Text variant="titleMedium" style={styles.emptyTitle}>No conversations yet</Text>
          <Text variant="bodyMedium" style={styles.emptySubtitle}>When you start chatting with project owners, they will appear here.</Text>
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={Divider}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
    backgroundColor: Colors.card,
  },
  headerTitle: {
    fontWeight: "700",
    color: Colors.text,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  listContent: {
    backgroundColor: Colors.card,
  },
  listItem: {
    paddingVertical: 8,
  },
  listTitle: {
    fontWeight: "600",
    fontSize: 16,
  },
  avatar: {
    backgroundColor: Colors.lavender,
    marginLeft: 8,
  },
  emptyIcon: {
    backgroundColor: 'transparent',
  },
  emptyTitle: {
    fontWeight: "700",
    marginTop: 24,
    color: Colors.text,
  },
  emptySubtitle: {
    textAlign: "center",
    marginTop: 8,
    color: "#64748b",
  },
});

export default ChatBoxScreen;
