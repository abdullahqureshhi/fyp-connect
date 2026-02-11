import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import {
  Searchbar,
  Text,
  Surface,
  ActivityIndicator,
  Chip,
  IconButton,
} from "react-native-paper";
import { useIsFocused } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { auth, FIREBASE_DB } from "../firebase";
import Colors from "../colors";
import InvestmentTile from "../components/InvestmentTile";
import FilterModal from "../components/FilterModal";

const MainScreen = ({ navigation }) => {
  const isFocused = useIsFocused();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = auth().currentUser;
  const [investorId, setInvestorId] = useState("");

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    priceRange: [0, 1000000],
    roiMin: 0,
    riskLevel: "all",
    marketCap: "all",
  });
  const [bookmarkedProjects, setBookmarkedProjects] = useState([]);

  // Filter Chip Options
  const filterChips = [
    { key: "all", label: "All" },
    { key: "Information Technology", label: "Tech" },
    { key: "Financial Technologies (Fintech)", label: "FinTech" },
    { key: "Green Energy and Environmental Technologies", label: "ESG" },
    { key: "Health and Medical Technologies", label: "Health" },
    { key: "Educational Technologies", label: "EdTech" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const queryRef = FIREBASE_DB.collection("project");
        const querySnapshot = await queryRef.get();
        const data = [];

        for (const doc of querySnapshot.docs) {
          const docData = doc.data();
          docData.id = doc.id;

          // Check if already invested
          const investQuery = FIREBASE_DB.collection("invest")
            .where("investorId", "==", user.uid);
          const querySnapshott = await investQuery.get();
          let projectFound = false;

          for (const docK of querySnapshott.docs) {
            if (docK.data().projectId === doc.id) {
              projectFound = true;
              break;
            }
          }

          if (!projectFound) {
            data.push({ ...docData });
          }
        }

        setCards(data);

        // Get investor ID
        const usersSnapshot = await FIREBASE_DB.collection("users").get();
        usersSnapshot.forEach((doc) => {
          if (doc.data().email.toLowerCase() === user.email) {
            setInvestorId(doc.id);
          }
        });

        // Fetch bookmarked projects
        const bookmarksSnapshot = await FIREBASE_DB.collection("invest")
          .where("investorId", "==", user.uid)
          .where("liked", "==", true)
          .get();
        const bookmarkedIds = bookmarksSnapshot.docs.map(doc => doc.data().projectId);
        setBookmarkedProjects(bookmarkedIds);

      } catch (error) {
        console.log("fetchData error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [isFocused]);


  // Filter Logic (Netflix-style)
  const getFilteredProjects = () => {
    return cards.filter((project) => {
      // Search filter
      const matchesSearch =
        searchQuery === "" ||
        project.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.category?.toLowerCase().includes(searchQuery.toLowerCase());

      // Chip filters
      const matchesChips =
        selectedFilters.length === 0 ||
        selectedFilters.includes("all") ||
        selectedFilters.some(filter => project.category?.includes(filter));

      // Advanced filters
      const budget = parseFloat(project.budget) || 0;
      const matchesPrice =
        budget >= advancedFilters.priceRange[0] &&
        budget <= advancedFilters.priceRange[1];

      return matchesSearch && matchesChips && matchesPrice;
    });
  };

  const handleBookmark = async (project) => {
    const isBookmarked = bookmarkedProjects.includes(project.id);

    try {
      if (isBookmarked) {
        // Remove bookmark
        const bookmarkQuery = await FIREBASE_DB.collection("invest")
          .where("investorId", "==", user.uid)
          .where("projectId", "==", project.id)
          .get();

        bookmarkQuery.docs.forEach(doc => doc.ref.delete());
        setBookmarkedProjects(prev => prev.filter(id => id !== project.id));
      } else {
        // Add bookmark
        await FIREBASE_DB.collection("invest").add({
          projectId: project.id,
          investorId: user.uid,
          liked: true,
        });
        setBookmarkedProjects(prev => [...prev, project.id]);
      }
    } catch (error) {
      console.error("Bookmark error:", error);
    }
  };

  const handleProjectPress = (project) => {
    navigation.navigate("ProjectDetails", { card: project });
  };

  const handleFilterChipPress = (chipKey) => {
    if (chipKey === "all") {
      setSelectedFilters([]);
    } else {
      setSelectedFilters(prev =>
        prev.includes(chipKey)
          ? prev.filter(k => k !== chipKey)
          : [...prev, chipKey]
      );
    }
  };

  const renderTile = ({ item }) => (
    <View style={styles.tileWrapper}>
      <InvestmentTile
        project={item}
        onPress={handleProjectPress}
        onBookmark={handleBookmark}
        isBookmarked={bookmarkedProjects.includes(item.id)}
      />
    </View>
  );

  const ListHeaderComponent = () => (
    <View>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search projects, categories..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          iconColor={Colors.primary}
          inputStyle={styles.searchInput}
          right={() => (
            <IconButton
              icon="tune"
              iconColor={Colors.primary}
              size={24}
              onPress={() => setFilterModalVisible(true)}
            />
          )}
        />
      </View>

      {/* Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsContainer}
        contentContainerStyle={styles.chipsContent}
      >
        {filterChips.map((chip) => (
          <Chip
            key={chip.key}
            selected={selectedFilters.includes(chip.key) || (chip.key === "all" && selectedFilters.length === 0)}
            onPress={() => handleFilterChipPress(chip.key)}
            style={[
              styles.chip,
              (selectedFilters.includes(chip.key) || (chip.key === "all" && selectedFilters.length === 0)) && styles.chipSelected
            ]}
            textStyle={styles.chipText}
            showSelectedOverlay
          >
            {chip.label}
          </Chip>
        ))}
      </ScrollView>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator animating={true} color={Colors.primary} size="large" />
        <Text variant="bodyLarge" style={styles.loadingText}>
          Discovering opportunities...
        </Text>
      </View>
    );
  }

  const filteredProjects = getFilteredProjects();

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredProjects}
        keyExtractor={(item) => item.id}
        renderItem={renderTile}
        numColumns={2}
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Icon name="magnify-close" size={64} color={Colors.textSecondary} />
            <Text variant="titleMedium" style={styles.emptyTitle}>
              No projects found
            </Text>
            <Text variant="bodyMedium" style={styles.emptyText}>
              Try adjusting your filters
            </Text>
          </View>
        )}
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
      />

      <FilterModal
        visible={filterModalVisible}
        onDismiss={() => setFilterModalVisible(false)}
        onApply={(filters) => setAdvancedFilters(filters)}
        initialFilters={advancedFilters}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  loadingText: {
    marginTop: 16,
    color: Colors.textSecondary,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: Colors.background,
  },
  searchBar: {
    backgroundColor: Colors.card,
    elevation: 2,
    shadowColor: Colors.glow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  searchInput: {
    color: Colors.text,
  },
  chipsContainer: {
    backgroundColor: Colors.background,
    paddingBottom: 16,
  },
  chipsContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: Colors.primary,
  },
  chipText: {
    color: Colors.text,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 24,
  },
  columnWrapper: {
    paddingHorizontal: 10,
  },
  tileWrapper: {
    flex: 1,
    maxWidth: '50%',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 80,
  },
  emptyTitle: {
    color: Colors.text,
    fontWeight: "700",
    marginTop: 16,
  },
  emptyText: {
    color: Colors.textSecondary,
    marginTop: 8,
  },
});

export default MainScreen;
