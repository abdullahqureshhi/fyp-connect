import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import {
  Searchbar,
  Card,
  Text,
  Surface,
  IconButton,
  Avatar,
  useTheme
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Colors from "../colors";

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const theme = useTheme();
  const [profiles, setProfiles] = useState([
    { id: "1", name: "Ayşe", age: 28, bio: "Tech entrepreneur focusing on AI-driven education tools.", image: require("../assets/user2.webp"), status: "Active" },
    { id: "2", name: "Mehmet", age: 30, bio: "Venture capitalist interested in green energy startups.", image: require("../assets/user1.webp"), status: "Investor" },
  ]);

  const onChangeSearch = query => setSearchQuery(query);

  const renderProfile = ({ item }) => (
    <Card style={styles.profileCard} elevation={1}>
      <Card.Content style={styles.cardContent}>
        <Avatar.Image source={item.image} size={64} style={styles.profileImage} />
        <View style={styles.profileInfo}>
          <Text variant="titleMedium" style={styles.profileName}>{item.name}, {item.age}</Text>
          <Text variant="bodySmall" style={styles.profileBio} numberOfLines={2}>{item.bio}</Text>
          <View style={styles.badgeContainer}>
            <Surface style={styles.badge} elevation={0}>
              <Text variant="labelSmall" style={styles.badgeText}>{item.status}</Text>
            </Surface>
          </View>
        </View>
        <IconButton
          icon="chevron-right"
          size={24}
          iconColor={Colors.primary}
          onPress={() => { }}
          style={styles.actionButton}
        />
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Surface style={styles.header} elevation={1}>
        <Text variant="headlineSmall" style={styles.title}>Network</Text>
        <Searchbar
          placeholder="Search connections..."
          onChangeText={onChangeSearch}
          value={searchQuery}
          style={styles.searchBar}
          iconColor={Colors.primary}
          inputStyle={styles.searchInput}
        />
      </Surface>

      <FlatList
        data={profiles}
        keyExtractor={item => item.id}
        renderItem={renderProfile}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
    paddingBottom: 24,
    backgroundColor: Colors.card,
  },
  title: {
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 20,
  },
  searchBar: {
    borderRadius: 12,
    backgroundColor: Colors.muted,
    elevation: 0,
    height: 48,
  },
  searchInput: {
    fontSize: 16,
    minHeight: 0,
  },
  listContent: {
    padding: 16,
  },
  profileCard: {
    marginBottom: 16,
    backgroundColor: Colors.card,
    borderRadius: 16,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileImage: {
    backgroundColor: Colors.lavender,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontWeight: "700",
    color: Colors.text,
  },
  profileBio: {
    color: "#64748b",
    marginTop: 2,
    marginBottom: 8,
  },
  badgeContainer: {
    flexDirection: "row",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: Colors.lavender,
  },
  badgeText: {
    fontWeight: "700",
    color: Colors.primary,
    textTransform: "uppercase",
  },
  actionButton: {
    marginRight: -8,
  },
});

export default SearchScreen;
