import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
} from "react-native";
import {
  Card,
  Text,
  IconButton,
  useTheme,
  Surface,
  ActivityIndicator,
  Button,
  FAB
} from "react-native-paper";
import { useIsFocused } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import Colors from "../colors";

const MyProjects = ({ navigation }) => {
  const isFocused = useIsFocused();
  const theme = useTheme();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = auth().currentUser;

  const fetchData = async () => {
    setLoading(true);
    try {
      if (!user) return;

      const querySnapshot = await firestore().collection("project")
        .where("entrepreneurId", "==", user.uid)
        .get();

      const dataa = querySnapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));

      setProjects(dataa);
    } catch (error) {
      console.error("Error fetching my projects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [isFocused]);

  const handleDeleteProject = async (projectId) => {
    Alert.alert(
      "Delete Project",
      "Are you sure you want to delete this project? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await firestore().collection("project").doc(projectId).delete();

              const investQuery = await firestore().collection("invest")
                .where("projectId", "==", projectId)
                .get();

              const promises = investQuery.docs.map((doc) => doc.ref.delete());
              await Promise.all(promises);

              await fetchData();
            } catch (error) {
              console.error("Error deleting project:", error);
              Alert.alert("Error", "Failed to delete project");
            }
          },
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <Card
      style={styles.card}
      onPress={() => navigation.navigate("ProjectDetailsEnt", { card: item })}
      elevation={1}
    >
      <Card.Cover source={{ uri: item.photo }} style={styles.cardCover} />
      <Card.Content style={styles.cardContent}>
        <View style={styles.headerRow}>
          <Text variant="titleMedium" style={styles.projectName}>{item.name}</Text>
          <IconButton
            icon="delete-outline"
            iconColor="#ff5252"
            size={20}
            onPress={() => handleDeleteProject(item.id)}
          />
        </View>
        <Text variant="bodySmall" style={styles.ownerText}>by {item.owner}</Text>
        <View style={styles.footerRow}>
          <View>
            <Text variant="labelSmall" style={styles.label}>Budget</Text>
            <Text variant="titleSmall" style={styles.value}>{item.budget}</Text>
          </View>
          <View style={styles.statusBadge}>
            <Text variant="labelSmall" style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Surface style={styles.header} elevation={1}>
        <Text variant="headlineSmall" style={styles.headerTitle}>My Projects</Text>
      </Surface>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator animating={true} color={Colors.primary} size="large" />
        </View>
      ) : projects.length === 0 ? (
        <View style={styles.centerContainer}>
          <Icon name="briefcase-outline" size={80} color={Colors.muted} />
          <Text variant="titleMedium" style={styles.emptyTitle}>No projects launched</Text>
          <Text variant="bodyMedium" style={styles.emptySubtitle}>You haven't uploaded any projects yet. Pitch your first vision!</Text>
          <Button
            mode="contained"
            onPress={() => navigation.navigate("UploadProject")}
            style={styles.launchButton}
          >
            Launch First Project
          </Button>
        </View>
      ) : (
        <FlatList
          data={projects}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate("UploadProject")}
        label="New Project"
      />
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
    paddingBottom: 100,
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
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: Colors.mint,
  },
  statusText: {
    color: "#059669",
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
  launchButton: {
    marginTop: 24,
    borderRadius: 8,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 20,
    backgroundColor: Colors.primary,
  },
});

export default MyProjects;
