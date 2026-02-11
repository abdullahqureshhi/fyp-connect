// // import React, { useState, useEffect } from "react";
// // import {
// //   View,
// //   StyleSheet,
// //   FlatList,
// //   ScrollView,
// //   TouchableOpacity,
// // } from "react-native";
// // import {
// //   Searchbar,
// //   Text,
// //   Surface,
// //   ActivityIndicator,
// //   Chip,
// //   IconButton,
// // } from "react-native-paper";
// // import { useIsFocused } from "@react-navigation/native";
// // import Icon from "react-native-vector-icons/MaterialCommunityIcons";
// // import { auth, FIREBASE_DB } from "../firebase";
// // import Colors from "../colors";
// // import InvestmentTile from "../components/InvestmentTile";
// // import FilterModal from "../components/FilterModal";

// // const MainScreen = ({ navigation }) => {
// //   const isFocused = useIsFocused();
// //   const [cards, setCards] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const user = auth().currentUser;
// //   const [investorId, setInvestorId] = useState("");

// //   // Search & Filter State
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [selectedFilters, setSelectedFilters] = useState([]);
// //   const [filterModalVisible, setFilterModalVisible] = useState(false);
// //   const [advancedFilters, setAdvancedFilters] = useState({
// //     priceRange: [0, 1000000],
// //     roiMin: 0,
// //     riskLevel: "all",
// //     marketCap: "all",
// //   });
// //   const [bookmarkedProjects, setBookmarkedProjects] = useState([]);

// //   // Filter Chip Options
// //   const filterChips = [
// //     { key: "all", label: "All" },
// //     { key: "Information Technology", label: "Tech" },
// //     { key: "Financial Technologies (Fintech)", label: "FinTech" },
// //     { key: "Green Energy and Environmental Technologies", label: "ESG" },
// //     { key: "Health and Medical Technologies", label: "Health" },
// //     { key: "Educational Technologies", label: "EdTech" },
// //   ];

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       setLoading(true);
// //       try {
// //         const queryRef = FIREBASE_DB.collection("project");
// //         const querySnapshot = await queryRef.get();
// //         const data = [];

// //         for (const doc of querySnapshot.docs) {
// //           const docData = doc.data();
// //           docData.id = doc.id;

// //           // Check if already invested
// //           const investQuery = FIREBASE_DB.collection("invest")
// //             .where("investorId", "==", user.uid);
// //           const querySnapshott = await investQuery.get();
// //           let projectFound = false;

// //           for (const docK of querySnapshott.docs) {
// //             if (docK.data().projectId === doc.id) {
// //               projectFound = true;
// //               break;
// //             }
// //           }

// //           if (!projectFound) {
// //             data.push({ ...docData });
// //           }
// //         }

// //         setCards(data);

// //         // Get investor ID
// //         const usersSnapshot = await FIREBASE_DB.collection("users").get();
// //         usersSnapshot.forEach((doc) => {
// //           if (doc.data().email.toLowerCase() === user.email) {
// //             setInvestorId(doc.id);
// //           }
// //         });

// //         // Fetch bookmarked projects
// //         const bookmarksSnapshot = await FIREBASE_DB.collection("invest")
// //           .where("investorId", "==", user.uid)
// //           .where("liked", "==", true)
// //           .get();
// //         const bookmarkedIds = bookmarksSnapshot.docs.map(doc => doc.data().projectId);
// //         setBookmarkedProjects(bookmarkedIds);

// //       } catch (error) {
// //         console.log("fetchData error:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     if (user) {
// //       fetchData();
// //     }
// //   }, [isFocused]);


// //   // Filter Logic (Netflix-style)
// //   const getFilteredProjects = () => {
// //     return cards.filter((project) => {
// //       // Search filter
// //       const matchesSearch =
// //         searchQuery === "" ||
// //         project.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //         project.category?.toLowerCase().includes(searchQuery.toLowerCase());

// //       // Chip filters
// //       const matchesChips =
// //         selectedFilters.length === 0 ||
// //         selectedFilters.includes("all") ||
// //         selectedFilters.some(filter => project.category?.includes(filter));

// //       // Advanced filters
// //       const budget = parseFloat(project.budget) || 0;
// //       const matchesPrice =
// //         budget >= advancedFilters.priceRange[0] &&
// //         budget <= advancedFilters.priceRange[1];

// //       return matchesSearch && matchesChips && matchesPrice;
// //     });
// //   };

// //   const handleBookmark = async (project) => {
// //     const isBookmarked = bookmarkedProjects.includes(project.id);

// //     try {
// //       if (isBookmarked) {
// //         // Remove bookmark
// //         const bookmarkQuery = await FIREBASE_DB.collection("invest")
// //           .where("investorId", "==", user.uid)
// //           .where("projectId", "==", project.id)
// //           .get();

// //         bookmarkQuery.docs.forEach(doc => doc.ref.delete());
// //         setBookmarkedProjects(prev => prev.filter(id => id !== project.id));
// //       } else {
// //         // Add bookmark
// //         await FIREBASE_DB.collection("invest").add({
// //           projectId: project.id,
// //           investorId: user.uid,
// //           liked: true,
// //         });
// //         setBookmarkedProjects(prev => [...prev, project.id]);
// //       }
// //     } catch (error) {
// //       console.error("Bookmark error:", error);
// //     }
// //   };

// //   const handleProjectPress = (project) => {
// //     navigation.navigate("ProjectDetails", { card: project });
// //   };

// //   const handleFilterChipPress = (chipKey) => {
// //     if (chipKey === "all") {
// //       setSelectedFilters([]);
// //     } else {
// //       setSelectedFilters(prev =>
// //         prev.includes(chipKey)
// //           ? prev.filter(k => k !== chipKey)
// //           : [...prev, chipKey]
// //       );
// //     }
// //   };

// //   const renderTile = ({ item }) => (
// //     <View style={styles.tileWrapper}>
// //       <InvestmentTile
// //         project={item}
// //         onPress={handleProjectPress}
// //         onBookmark={handleBookmark}
// //         isBookmarked={bookmarkedProjects.includes(item.id)}
// //       />
// //     </View>
// //   );

// //   const ListHeaderComponent = () => (
// //     <View>
// //       {/* Search Bar */}
// //       <View style={styles.searchContainer}>
// //         <Searchbar
// //           placeholder="Search projects, categories..."
// //           onChangeText={setSearchQuery}
// //           value={searchQuery}
// //           style={styles.searchBar}
// //           iconColor={Colors.primary}
// //           inputStyle={styles.searchInput}
// //           right={() => (
// //             <IconButton
// //               icon="tune"
// //               iconColor={Colors.primary}
// //               size={24}
// //               onPress={() => setFilterModalVisible(true)}
// //             />
// //           )}
// //         />
// //       </View>

// //       {/* Filter Chips */}
// //       <ScrollView
// //         horizontal
// //         showsHorizontalScrollIndicator={false}
// //         style={styles.chipsContainer}
// //         contentContainerStyle={styles.chipsContent}
// //       >
// //         {filterChips.map((chip) => (
// //           <Chip
// //             key={chip.key}
// //             selected={selectedFilters.includes(chip.key) || (chip.key === "all" && selectedFilters.length === 0)}
// //             onPress={() => handleFilterChipPress(chip.key)}
// //             style={[
// //               styles.chip,
// //               (selectedFilters.includes(chip.key) || (chip.key === "all" && selectedFilters.length === 0)) && styles.chipSelected
// //             ]}
// //             textStyle={styles.chipText}
// //             showSelectedOverlay
// //           >
// //             {chip.label}
// //           </Chip>
// //         ))}
// //       </ScrollView>
// //     </View>
// //   );

// //   if (loading) {
// //     return (
// //       <View style={styles.loadingContainer}>
// //         <ActivityIndicator animating={true} color={Colors.primary} size="large" />
// //         <Text variant="bodyLarge" style={styles.loadingText}>
// //           Discovering opportunities...
// //         </Text>
// //       </View>
// //     );
// //   }

// //   const filteredProjects = getFilteredProjects();

// //   return (
// //     <View style={styles.container}>
// //       <FlatList
// //         data={filteredProjects}
// //         keyExtractor={(item) => item.id}
// //         renderItem={renderTile}
// //         numColumns={2}
// //         ListHeaderComponent={ListHeaderComponent}
// //         ListEmptyComponent={() => (
// //           <View style={styles.emptyContainer}>
// //             <Icon name="magnify-close" size={64} color={Colors.textSecondary} />
// //             <Text variant="titleMedium" style={styles.emptyTitle}>
// //               No projects found
// //             </Text>
// //             <Text variant="bodyMedium" style={styles.emptyText}>
// //               Try adjusting your filters
// //             </Text>
// //           </View>
// //         )}
// //         stickyHeaderIndices={[0]}
// //         showsVerticalScrollIndicator={false}
// //         contentContainerStyle={styles.listContent}
// //         columnWrapperStyle={styles.columnWrapper}
// //       />

// //       <FilterModal
// //         visible={filterModalVisible}
// //         onDismiss={() => setFilterModalVisible(false)}
// //         onApply={(filters) => setAdvancedFilters(filters)}
// //         initialFilters={advancedFilters}
// //       />
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: Colors.background,
// //   },
// //   loadingContainer: {
// //     flex: 1,
// //     justifyContent: "center",
// //     alignItems: "center",
// //     backgroundColor: Colors.background,
// //   },
// //   loadingText: {
// //     marginTop: 16,
// //     color: Colors.textSecondary,
// //   },
// //   searchContainer: {
// //     paddingHorizontal: 16,
// //     paddingTop: 16,
// //     paddingBottom: 12,
// //     backgroundColor: Colors.background,
// //   },
// //   searchBar: {
// //     backgroundColor: Colors.card,
// //     elevation: 2,
// //     shadowColor: Colors.glow,
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.2,
// //     shadowRadius: 4,
// //   },
// //   searchInput: {
// //     color: Colors.text,
// //   },
// //   chipsContainer: {
// //     backgroundColor: Colors.background,
// //     paddingBottom: 16,
// //   },
// //   chipsContent: {
// //     paddingHorizontal: 16,
// //     gap: 8,
// //   },
// //   chip: {
// //     backgroundColor: Colors.surface,
// //     borderColor: Colors.border,
// //     borderWidth: 1,
// //     marginRight: 8,
// //   },
// //   chipSelected: {
// //     backgroundColor: Colors.primary,
// //   },
// //   chipText: {
// //     color: Colors.text,
// //     fontWeight: "600",
// //   },
// //   listContent: {
// //     paddingBottom: 24,
// //   },
// //   columnWrapper: {
// //     paddingHorizontal: 10,
// //   },
// //   tileWrapper: {
// //     flex: 1,
// //     maxWidth: '50%',
// //   },
// //   emptyContainer: {
// //     flex: 1,
// //     justifyContent: "center",
// //     alignItems: "center",
// //     paddingVertical: 80,
// //   },
// //   emptyTitle: {
// //     color: Colors.text,
// //     fontWeight: "700",
// //     marginTop: 16,
// //   },
// //   emptyText: {
// //     color: Colors.textSecondary,
// //     marginTop: 8,
// //   },
// // });

// // export default MainScreen;


// import React, { useState, useEffect } from "react";
// import {
//   View,
//   StyleSheet,
//   FlatList,
//   ScrollView,
//   TouchableOpacity,
//   Image,
// } from "react-native";
// import {
//   Searchbar,
//   Text,
//   ActivityIndicator,
//   Chip,
//   IconButton,
// } from "react-native-paper";
// import { useIsFocused } from "@react-navigation/native";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons";
// import { auth, FIREBASE_DB } from "../firebase";
// import Colors from "../colors";
// import FilterModal from "../components/FilterModal";

// const MainScreen = ({ navigation }) => {
//   const isFocused = useIsFocused();
//   const [cards, setCards] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const user = auth().currentUser;

//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedFilters, setSelectedFilters] = useState([]);
//   const [filterModalVisible, setFilterModalVisible] = useState(false);
//   const [advancedFilters, setAdvancedFilters] = useState({
//     priceRange: [0, 1000000],
//     roiMin: 0,
//     riskLevel: "all",
//     marketCap: "all",
//   });

//   const filterChips = [
//     { key: "all", label: "All" },
//     { key: "Information Technology", label: "Tech" },
//     { key: "Financial Technologies (Fintech)", label: "FinTech" },
//     { key: "Green Energy and Environmental Technologies", label: "ESG" },
//     { key: "Health and Medical Technologies", label: "Health" },
//     { key: "Educational Technologies", label: "EdTech" },
//   ];

//   // Fetch projects
//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const querySnapshot = await FIREBASE_DB.collection("project").get();
//         const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
//         setCards(data);
//       } catch (error) {
//         console.log("fetchData error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (user) fetchData();
//   }, [isFocused]);

//   const getFilteredProjects = () => {
//     return cards.filter(project => {
//       const matchesSearch =
//         searchQuery === "" ||
//         project.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         project.category?.toLowerCase().includes(searchQuery.toLowerCase());
//       const matchesChips =
//         selectedFilters.length === 0 ||
//         selectedFilters.includes("all") ||
//         selectedFilters.some(f => project.category?.includes(f));
//       const budget = parseFloat(project.budget) || 0;
//       const matchesPrice =
//         budget >= advancedFilters.priceRange[0] &&
//         budget <= advancedFilters.priceRange[1];
//       return matchesSearch && matchesChips && matchesPrice;
//     });
//   };

//   const handleProjectPress = project => {
//     navigation.navigate("ProjectDetails", { card: project });
//   };

//   const handleFilterChipPress = chipKey => {
//     if (chipKey === "all") setSelectedFilters([]);
//     else {
//       setSelectedFilters(prev =>
//         prev.includes(chipKey)
//           ? prev.filter(k => k !== chipKey)
//           : [...prev, chipKey]
//       );
//     }
//   };

//   const renderTile = ({ item }) => (
//     <TouchableOpacity
//       style={styles.projectCard}
//       onPress={() => handleProjectPress(item)}
//       activeOpacity={0.9}
//     >
//       {item.imageURL ? (
//         <Image source={{ uri: item.imageURL }} style={styles.projectImage} />
//       ) : (
//         <View style={[styles.projectImage, { backgroundColor: Colors.surface }]} />
//       )}
//       <View style={styles.textOverlay}>
//         <Text variant="titleMedium" style={styles.projectName}>
//           {item.name}
//         </Text>
//         <Text variant="bodyMedium" style={styles.projectFounder}>
//           Founder: {item.founderName || "N/A"}
//         </Text>
//         <Text variant="bodySmall" style={styles.projectCategory}>
//           Category: {item.category || "N/A"}
//         </Text>
//         <Text
//           variant="bodySmall"
//           style={styles.projectDescription}
//           numberOfLines={2}
//           ellipsizeMode="tail"
//         >
//           {item.description || "No description available."}
//         </Text>
//       </View>
//     </TouchableOpacity>
//   );

//   const ListHeaderComponent = () => (
//     <View>
//       <View style={styles.searchContainer}>
//         <Searchbar
//           placeholder="Search projects, categories..."
//           onChangeText={setSearchQuery}
//           value={searchQuery}
//           style={styles.searchBar}
//           iconColor={Colors.primary}
//           inputStyle={styles.searchInput}
//           right={() => (
//             <IconButton
//               icon="tune"
//               iconColor={Colors.primary}
//               size={24}
//               onPress={() => setFilterModalVisible(true)}
//             />
//           )}
//         />
//       </View>

//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         style={styles.chipsContainer}
//         contentContainerStyle={styles.chipsContent}
//       >
//         {filterChips.map(chip => (
//           <Chip
//             key={chip.key}
//             selected={
//               selectedFilters.includes(chip.key) ||
//               (chip.key === "all" && selectedFilters.length === 0)
//             }
//             onPress={() => handleFilterChipPress(chip.key)}
//             style={[
//               styles.chip,
//               (selectedFilters.includes(chip.key) ||
//                 (chip.key === "all" && selectedFilters.length === 0)) &&
//               styles.chipSelected,
//             ]}
//             textStyle={styles.chipText}
//             showSelectedOverlay
//           >
//             {chip.label}
//           </Chip>
//         ))}
//       </ScrollView>
//     </View>
//   );

//   if (loading) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator animating color={Colors.primary} size="large" />
//         <Text variant="bodyLarge" style={styles.loadingText}>
//           Discovering opportunities...
//         </Text>
//       </View>
//     );
//   }

//   const filteredProjects = getFilteredProjects();

//   return (
//     <View style={styles.container}>
//       <FlatList
//         key="single-column"
//         data={filteredProjects}
//         keyExtractor={item => item.id}
//         renderItem={renderTile}
//         ListHeaderComponent={ListHeaderComponent}
//         ListEmptyComponent={() => (
//           <View style={styles.emptyContainer}>
//             <Icon name="magnify-close" size={64} color={Colors.textSecondary} />
//             <Text variant="titleMedium" style={styles.emptyTitle}>
//               No projects found
//             </Text>
//             <Text variant="bodyMedium" style={styles.emptyText}>
//               Try adjusting your filters
//             </Text>
//           </View>
//         )}
//         stickyHeaderIndices={[0]}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//       />

//       <FilterModal
//         visible={filterModalVisible}
//         onDismiss={() => setFilterModalVisible(false)}
//         onApply={filters => setAdvancedFilters(filters)}
//         initialFilters={advancedFilters}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.background },
//   loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: Colors.background },
//   loadingText: { marginTop: 16, color: Colors.textSecondary },
//   searchContainer: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, backgroundColor: Colors.background },
//   searchBar: { backgroundColor: Colors.card, elevation: 2 },
//   searchInput: { color: Colors.text },
//   chipsContainer: { backgroundColor: Colors.background, paddingBottom: 16 },
//   chipsContent: { paddingHorizontal: 16, gap: 8 },
//   chip: { backgroundColor: Colors.surface, borderColor: Colors.border, borderWidth: 1, marginRight: 8 },
//   chipSelected: { backgroundColor: Colors.primary },
//   chipText: { color: Colors.text, fontWeight: "600" },
//   listContent: { paddingBottom: 24, paddingHorizontal: 16 },
//   projectCard: {
//     marginBottom: 16,
//     borderRadius: 16,
//     overflow: "hidden",
//     backgroundColor: Colors.card,
//     elevation: 4,
//     shadowColor: Colors.glow,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.25,
//     shadowRadius: 8,
//   },
//   projectImage: { width: "100%", height: 220, resizeMode: "cover" },
//   textOverlay: { padding: 16 },
//   projectName: { color: Colors.text, fontWeight: "700", fontSize: 20, marginBottom: 4 },
//   projectFounder: { color: Colors.textSecondary, fontSize: 14 },
//   projectCategory: { color: Colors.textSecondary, fontSize: 13, marginBottom: 6 },
//   projectDescription: { color: Colors.text, fontSize: 14, lineHeight: 20 },
//   emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", paddingVertical: 80 },
//   emptyTitle: { color: Colors.text, fontWeight: "700", marginTop: 16 },
//   emptyText: { color: Colors.textSecondary, marginTop: 8 },
// });

// export default MainScreen;
import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
} from "react-native";
import {
  Searchbar,
  Text,
  ActivityIndicator,
  Chip,
  IconButton,
  Surface,
} from "react-native-paper";
import { useIsFocused } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { auth, FIREBASE_DB } from "../firebase";
import Colors from "../colors";
import FilterModal from "../components/FilterModal";
import { Swipeable } from "react-native-gesture-handler";

const { width } = Dimensions.get("window");

const MainScreen = ({ navigation }) => {
  const isFocused = useIsFocused();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = auth().currentUser;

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
        const querySnapshot = await FIREBASE_DB.collection("project").get();
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        if (user) {
          const bookmarksSnapshot = await FIREBASE_DB.collection("invest")
            .where("investorId", "==", user.uid)
            .where("liked", "==", true)
            .get();
          const bookmarkedIds = bookmarksSnapshot.docs.map(
            (doc) => doc.data().projectId
          );
          setBookmarkedProjects(bookmarkedIds);
        }

        setCards(data);
      } catch (error) {
        console.log("fetchData error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchData();
  }, [isFocused]);

  const getFilteredProjects = () => {
    return cards.filter((project) => {
      const matchesSearch =
        searchQuery === "" ||
        project.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.category?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesChips =
        selectedFilters.length === 0 ||
        selectedFilters.includes("all") ||
        selectedFilters.some((f) => project.category?.includes(f));
      const budget = parseFloat(project.budget) || 0;
      const matchesPrice =
        budget >= advancedFilters.priceRange[0] &&
        budget <= advancedFilters.priceRange[1];
      return matchesSearch && matchesChips && matchesPrice;
    });
  };

  const handleProjectPress = (project) => {
    navigation.navigate("ProjectDetails", { card: project });
  };

  const handleFilterChipPress = (chipKey) => {
    if (chipKey === "all") setSelectedFilters([]);
    else {
      setSelectedFilters((prev) =>
        prev.includes(chipKey)
          ? prev.filter((k) => k !== chipKey)
          : [...prev, chipKey]
      );
    }
  };

  const handleBookmark = async (project) => {
    const isBookmarked = bookmarkedProjects.includes(project.id);
    try {
      if (isBookmarked) {
        const bookmarkQuery = await FIREBASE_DB.collection("invest")
          .where("investorId", "==", user.uid)
          .where("projectId", "==", project.id)
          .get();
        bookmarkQuery.docs.forEach((doc) => doc.ref.delete());
        setBookmarkedProjects((prev) => prev.filter((id) => id !== project.id));
      } else {
        await FIREBASE_DB.collection("invest").add({
          projectId: project.id,
          investorId: user.uid,
          liked: true,
          timestamp: new Date(),
        });
        setBookmarkedProjects((prev) => [...prev, project.id]);
      }
    } catch (error) {
      console.error("Bookmark error:", error);
    }
  };

  const handleDelete = (project) => {
    Alert.alert(
      "Hide Project",
      "Would you like to remove this project from your feed?",
      [
        { text: "No", style: "cancel" },
        {
          text: "Yes, Hide",
          style: "destructive",
          onPress: () =>
            setCards((prev) => prev.filter((p) => p.id !== project.id)),
        },
      ]
    );
  };

  const renderRightActions = (project) => (
    <View style={styles.swipeRightAction}>
      <Icon
        name={bookmarkedProjects.includes(project.id) ? "heart" : "heart-outline"}
        size={38}
        color="#FFF"
      />
      <Text style={styles.swipeActionText}>
        {bookmarkedProjects.includes(project.id) ? "Liked" : "Like"}
      </Text>
    </View>
  );

  const renderLeftActions = () => (
    <View style={styles.swipeLeftAction}>
      <Icon name="eye-off-outline" size={38} color="#FFF" />
      <Text style={styles.swipeActionText}>Hide</Text>
    </View>
  );

  const renderTile = ({ item }) => (
    <View style={styles.cardContainer}>
      <Swipeable
        renderLeftActions={renderLeftActions}
        renderRightActions={() => renderRightActions(item)}
        onSwipeableLeftOpen={() => handleDelete(item)}
        onSwipeableRightOpen={() => handleBookmark(item)}
        friction={2}
        rightThreshold={40}
        leftThreshold={40}
      >
        <Surface style={styles.projectCard} elevation={2}>
          <TouchableOpacity
            style={styles.cardTouchable}
            onPress={() => handleProjectPress(item)}
            activeOpacity={0.95}
          >
            {item.imageURL || item.photo ? (
              <Image
                source={{ uri: item.imageURL || item.photo }}
                style={styles.projectImage}
              />
            ) : (
              <View
                style={[styles.projectImage, { backgroundColor: Colors.surface }]}
              >
                <Icon
                  name="image-off-outline"
                  size={48}
                  color={Colors.textMuted}
                />
              </View>
            )}

            <View style={styles.cardInfo}>
              <View style={styles.categoryRow}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{item.category || "General"}</Text>
                </View>
                {bookmarkedProjects.includes(item.id) && (
                  <Icon name="heart" size={20} color={Colors.primary} />
                )}
              </View>

              <Text style={styles.projectName}>{item.name}</Text>

              <View style={styles.founderRow}>
                <Surface style={styles.avatarMini} elevation={0}>
                  <Text style={styles.avatarText}>
                    {(item.founderName || item.owner || "F")[0].toUpperCase()}
                  </Text>
                </Surface>
                <Text style={styles.founderName}>
                  {item.founderName || item.owner || "Visionary Founder"}
                </Text>
              </View>

              <Text
                style={styles.projectDescription}
                numberOfLines={2}
                ellipsizeMode="tail"
              >
                {item.description || "No project description provided."}
              </Text>
            </View>
          </TouchableOpacity>
        </Surface>
      </Swipeable>
    </View>
  );

  const ListHeaderComponent = () => (
    <View style={styles.headerWrapper}>
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search innovative projects..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          iconColor={Colors.primary}
          placeholderTextColor={Colors.textMuted}
          inputStyle={styles.searchInput}
          right={() => (
            <IconButton
              icon="tune-variant"
              iconColor={Colors.primary}
              size={24}
              onPress={() => setFilterModalVisible(true)}
            />
          )}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsContainer}
        contentContainerStyle={styles.chipsContent}
      >
        {filterChips.map((chip) => (
          <Chip
            key={chip.key}
            selected={
              selectedFilters.includes(chip.key) ||
              (chip.key === "all" && selectedFilters.length === 0)
            }
            onPress={() => handleFilterChipPress(chip.key)}
            style={[
              styles.chip,
              (selectedFilters.includes(chip.key) ||
                (chip.key === "all" && selectedFilters.length === 0)) &&
              styles.chipSelected,
            ]}
            textStyle={[
              styles.chipText,
              (selectedFilters.includes(chip.key) ||
                (chip.key === "all" && selectedFilters.length === 0)) &&
              styles.chipTextSelected,
            ]}
          >
            {chip.label}
          </Chip>
        ))}
      </ScrollView>

      <View style={styles.discoveryHeader}>
        <Text style={styles.discoveryTitle}>Discovery Feed</Text>
        <Text style={styles.discoverySubtitle}>Swipe right to invest interest, left to pass</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator animating color={Colors.primary} size="large" />
        <Text style={styles.loadingText}>Syncing opportunities...</Text>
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
        ListHeaderComponent={ListHeaderComponent}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Surface style={styles.emptyIconCircle} elevation={1}>
              <Icon name="rocket-launch-outline" size={48} color={Colors.textMuted} />
            </Surface>
            <Text style={styles.emptyTitle}>No matching ventures</Text>
            <Text style={styles.emptyText}>Adjust your filters to see more projects</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        removeClippedSubviews={true}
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
    fontSize: 16,
    letterSpacing: 0.5,
  },
  headerWrapper: {
    backgroundColor: Colors.background,
    paddingTop: 10,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchBar: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    height: 54,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    color: Colors.text,
    fontSize: 15,
  },
  chipsContainer: {
    marginBottom: 20,
  },
  chipsContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  chip: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    borderWidth: 1,
    height: 38,
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: "600",
  },
  chipTextSelected: {
    color: "#FFF",
  },
  discoveryHeader: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  discoveryTitle: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  discoverySubtitle: {
    color: Colors.textSecondary,
    fontSize: 14,
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 40,
  },
  cardContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
  },
  projectCard: {
    backgroundColor: Colors.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  cardTouchable: {
    width: '100%',
  },
  projectImage: {
    width: "100%",
    height: 320,
    resizeMode: "cover",
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInfo: {
    padding: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    backgroundColor: 'rgba(124, 58, 237, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  categoryText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  projectName: {
    color: Colors.text,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10,
    lineHeight: 28,
  },
  founderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarMini: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  avatarText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  founderName: {
    color: Colors.textSecondary,
    fontSize: 15,
    fontWeight: '500',
  },
  projectDescription: {
    color: Colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
  swipeRightAction: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: 30,
    borderRadius: 24,
  },
  swipeLeftAction: {
    flex: 1,
    backgroundColor: Colors.error || "#EF4444",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: 30,
    borderRadius: 24,
  },
  swipeActionText: {
    color: "white",
    fontWeight: "800",
    marginTop: 8,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
    paddingHorizontal: 40,
  },
  emptyIconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emptyTitle: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: "700",
    textAlign: 'center',
  },
  emptyText: {
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: 10,
    fontSize: 15,
  },
});

export default MainScreen;
