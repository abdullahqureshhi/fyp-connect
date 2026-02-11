import React from "react";
import {
  View,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import {
  Text,
  Button,
  IconButton,
  Surface,
  useTheme,
  Badge
} from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import Colors from "../colors";

const ProjectDetailsEnt = ({ route }) => {
  const { card } = route.params;
  const navigation = useNavigation();
  const theme = useTheme();

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleChat = async () => {
    try {
      const documentSnapshot = await firestore().collection("users").doc(card.entrepreneurId).get();
      if (documentSnapshot.exists) {
        navigation.navigate("ChatList", { email: documentSnapshot.data().email });
      }
    } catch (error) {
      console.error("Chat error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image
            source={
              card.image || card.photo
                ? { uri: card.image || card.photo }
                : require("../assets/logoConnect.png")
            }
            style={styles.cardImage}
          />
          <IconButton
            icon="chevron-left"
            size={24}
            iconColor={Colors.text}
            style={styles.backButton}
            onPress={handleGoBack}
          />
        </View>

        <Surface style={styles.contentContainer} elevation={0}>
          <View style={styles.headerRow}>
            <Surface style={styles.tag} elevation={0}>
              <Text variant="labelSmall" style={styles.tagText}>{card.category}</Text>
            </Surface>
            <Badge style={styles.statusBadge}>{card.status}</Badge>
          </View>

          <Text variant="headlineMedium" style={styles.cardName}>{card.name}</Text>
          <Text variant="bodyLarge" style={styles.ownerText}>by You</Text>

          <Surface style={styles.budgetCard} elevation={1}>
            <Text variant="labelSmall" style={styles.budgetLabel}>Target Budget</Text>
            <Text variant="headlineSmall" style={styles.budgetValue}>{card.budget}</Text>
          </Surface>

          <Text variant="titleMedium" style={styles.sectionTitle}>About the Project</Text>
          <Text variant="bodyMedium" style={styles.cardDescription}>{card.description}</Text>
        </Surface>
      </ScrollView>

      <Surface style={styles.footer} elevation={4}>
        <Button
          mode="contained"
          onPress={handleGoBack}
          style={styles.backButtonStyle}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
        >
          Back to List
        </Button>
      </Surface>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: 350,
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  contentContainer: {
    padding: 24,
    marginTop: -32,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  tag: {
    backgroundColor: Colors.lavender,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagText: {
    color: Colors.primary,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  statusBadge: {
    backgroundColor: Colors.mint,
    color: "#059669",
    paddingHorizontal: 12,
    height: 28,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: "700",
  },
  cardName: {
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 4,
  },
  ownerText: {
    color: "#64748b",
    marginBottom: 24,
  },
  budgetCard: {
    backgroundColor: Colors.card,
    padding: 20,
    borderRadius: 20,
    marginBottom: 32,
  },
  budgetLabel: {
    color: "#94a3b8",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  budgetValue: {
    fontWeight: "700",
    color: Colors.primary,
  },
  sectionTitle: {
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 8,
  },
  cardDescription: {
    color: "#475569",
    lineHeight: 24,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  backButtonStyle: {
    borderRadius: 16,
    backgroundColor: Colors.primary,
  },
  buttonContent: {
    height: 56,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: "700",
  },
});

export default ProjectDetailsEnt;
