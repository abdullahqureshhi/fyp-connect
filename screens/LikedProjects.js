import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Dimensions,
} from "react-native";
import {
  Card,
  Text,
  IconButton,
  useTheme,
  Surface,
  ActivityIndicator,
  Button
} from "react-native-paper";
import { useIsFocused } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { auth, FIREBASE_DB } from "../firebase";
import Colors from "../colors";

const { width } = Dimensions.get("window");

const LikedProjects = ({ navigation }) => {
  const isFocused = useIsFocused();
  const theme = useTheme();
  const [likedProjects, setLikedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = auth().currentUser;

  const fetchData = async () => {
    setLoading(true);
    try {
      if (!user) return;

      const querySnapshot = await FIREBASE_DB.collection("invest")
        .where("investorId", "==", user.uid)
        .where("liked", "==", true)
        .get();

      const projects = [];
      const promises = querySnapshot.docs.map(async (docX) => {
        const projectDoc = await FIREBASE_DB.collection("project").doc(docX.data().projectId).get();
        if (projectDoc.exists) {
          projects.push({ ...projectDoc.data(), id: projectDoc.id });
        }
      });

      await Promise.all(promises);
      setLikedProjects(projects);
    } catch (error) {
      console.error("Error fetching liked projects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [isFocused]);

  const handleDeleteLiked = async (projectId) => {
    try {
      const querySnapshot = await FIREBASE_DB.collection("invest")
        .where("projectId", "==", projectId)
        .where("investorId", "==", user.uid)
        .get();

      const promises = querySnapshot.docs.map((doc) => doc.ref.delete());
      await Promise.all(promises);
      await fetchData();
    } catch (error) {
      console.error("Error deleting liked project:", error);
    }
  };

  const renderItem = ({ item }) => (
    <Card
      style={styles.card}
      onPress={() => navigation.navigate("ProjectDetails", { card: item })}
      elevation={1}
    >
      <Card.Cover source={{ uri: item.photo }} style={styles.cardCover} />
      <Card.Content style={styles.cardContent}>
        <View style={styles.headerRow}>
          <Text variant="titleMedium" style={styles.projectName}>{item.name}</Text>
          <IconButton
            icon="heart-remove"
            iconColor="#ff5252"
            size={20}
            onPress={() => handleDeleteLiked(item.id)}
          />
        </View>
        <Text variant="bodySmall" style={styles.ownerText}>by {item.owner}</Text>
        <View style={styles.footerRow}>
          <View>
            <Text variant="labelSmall" style={styles.label}>Budget</Text>
            <Text variant="titleSmall" style={styles.value}>{item.budget}</Text>
          </View>
          <View style={styles.categoryBadge}>
            <Text variant="labelSmall" style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Surface style={styles.header} elevation={1}>
        <Text variant="headlineSmall" style={styles.headerTitle}>Liked Projects</Text>
      </Surface>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator animating={true} color={Colors.primary} size="large" />
        </View>
      ) : likedProjects.length === 0 ? (
        <View style={styles.centerContainer}>
          <Icon name="heart-outline" size={80} color={Colors.muted} />
          <Text variant="titleMedium" style={styles.emptyTitle}>No liked projects yet</Text>
          <Text variant="bodyMedium" style={styles.emptySubtitle}>Start exploring and like projects that interest you!</Text>
          <Button mode="contained" onPress={() => navigation.navigate("Main Screen")} style={styles.exploreButton}>
            Explore Projects
          </Button>
        </View>
      ) : (
        <FlatList
          data={likedProjects}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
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
    padding: 16,
  },
  card: {
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: Colors.card,
    overflow: "hidden",
  },
  cardCover: {
    height: 150,
  },
  cardContent: {
    paddingTop: 4,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  projectName: {
    fontWeight: "700",
    color: Colors.text,
    flex: 1,
  },
  ownerText: {
    color: "#64748b",
    marginTop: -8,
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 12,
  },
  label: {
    color: "#94a3b8",
    textTransform: "uppercase",
  },
  value: {
    fontWeight: "600",
    color: Colors.text,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: Colors.lavender,
  },
  categoryText: {
    color: Colors.primary,
    fontWeight: "600",
    fontSize: 10,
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
  exploreButton: {
    marginTop: 24,
    borderRadius: 8,
  },
});

export default LikedProjects;
