import { ThemedText } from "@/components/ThemedText";
import { useAuth } from "@/contexts/AuthContext";
import { useThemeColor } from "@/hooks/useThemeColor";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Dimensions,
  FlatList,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const allCategories = [
  {
    id: 1,
    title: "Living Room",
    icon: "🛋️",
    count: 8,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    color: "#E8F4F8",
  },
  {
    id: 2,
    title: "Bedroom",
    icon: "�️",
    count: 7,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&h=200&fit=crop",
    color: "#FFF4E6",
  },
  {
    id: 3,
    title: "Dining",
    icon: "🍽️",
    count: 7,
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
    color: "#F0F8E6",
  },
  {
    id: 4,
    title: "Office",
    icon: "�",
    count: 7,
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&h=200&fit=crop",
    color: "#F8E6F4",
  },
  {
    id: 5,
    title: "Storage",
    icon: "📚",
    count: 7,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    color: "#E6F4F8",
  },
  {
    id: 6,
    title: "Lighting",
    icon: "✨",
    count: 7,
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=300&h=200&fit=crop",
    color: "#F4E6E6",
  },
  {
    id: 7,
    title: "Chairs",
    icon: "🪑",
    count: 5,
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop&crop=center",
    color: "#E6F8F0",
  },
  {
    id: 8,
    title: "Tables",
    icon: "🪑",
    count: 4,
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop&crop=center",
    color: "#F0E6F8",
  },
];

export default function CategoriesScreen() {
  const backgroundColor = useThemeColor(
    { light: "#FAFAFA", dark: "#0f0f23" },
    "background"
  );
  const tintColor = useThemeColor(
    { light: "#667eea", dark: "#818cf8" },
    "tint"
  );
  const textColor = useThemeColor(
    { light: "#2A2A2A", dark: "#f9fafb" },
    "text"
  );
  const cardColor = useThemeColor(
    { light: "#ffffff", dark: "#1e1e2e" },
    "background"
  );

  const { user } = useAuth();

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCategories, setFilteredCategories] = useState(allCategories);

  useEffect(() => {
    if (!user) {
      Alert.alert(
        "Authentication required",
        "You need to be logged in to access this feature.",
        [
          {
            text: "Cancel",
            onPress: () => router.back(),
            style: "cancel",
          },
          {
            text: "Login",
            onPress: () => router.push("/(auth)/signin"),
            style: "default",
          },
        ]
      );
    }
  }, [user]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = allCategories.filter((category) =>
      category.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredCategories(filtered);
  };

  const handleCategoryPress = (category: any) => {
    router.push({
      pathname: "/products",
      params: { category: category.title },
    });
  };

  const renderCategory = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[styles.categoryItem, { backgroundColor: item.color }]}
      onPress={() => handleCategoryPress(item)}
      activeOpacity={0.8}
    >
      <Text style={styles.categoryEmoji}>{item.icon}</Text>
      <Text style={styles.categoryText}>{item.title}</Text>
      <Text style={styles.categoryCount}>{item.count} items</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <StatusBar barStyle="dark-content" backgroundColor={backgroundColor} />
      <ScrollView
        showsVerticalScrollIndicator={true}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 20 }}>

      {/* Header */}
      <LinearGradient
        colors={["#667eea", "#764ba2"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity
          style={styles.backButtonContainer}
          onPress={() => router.back()}
        >
          <Text style={[styles.backButton, { color: "#FFFFFF" }]}>‹</Text>
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>All Categories</Text>
          <Text style={styles.headerSubtitle}>
            Browse furniture by category
          </Text>
        </View>
        <View style={styles.placeholder} />
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={[styles.searchInput, { color: textColor }]}
            placeholder="Search categories..."
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => handleSearch("")}
            >
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Categories Title */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText style={[styles.sectionTitle, { color: textColor }]}>
            Browse Categories
          </ThemedText>
          <TouchableOpacity>
            {/* <ThemedText style={[styles.seeAll, { color: tintColor }]}>
              Filter
            </ThemedText> */}
          </TouchableOpacity>
        </View>

        {/* Categories List */}
        <FlatList
          data={filteredCategories}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          contentContainerStyle={styles.categoriesList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View
                style={[
                  styles.emptyIconContainer,
                  { backgroundColor: "#F5F5F5" },
                ]}
              >
                <Text style={styles.emptyIcon}>🔍</Text>
              </View>
              <ThemedText style={[styles.emptyText, { color: textColor }]}>
                No categories found
              </ThemedText>
              <ThemedText style={[styles.emptySubtext, { color: "#666666" }]}>
                Try a different search term or browse all categories
              </ThemedText>
            </View>
          }
        />
      </View>

      {/* Banner */}
      {/* <View style={styles.section}>
        <LinearGradient
          colors={["#FF9A8B", "#A8E6CF"]}
          style={styles.banner}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.bannerContent}>
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>Special Offer</Text>
              <Text style={styles.bannerSubtitle}>
                Up to 50% off on selected items
              </Text>
              <TouchableOpacity style={styles.bannerButton}>
                <Text style={styles.bannerButtonText}>Shop Now</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.bannerImageContainer}>
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200",
                }}
                style={styles.bannerImage}
              />
            </View>
          </View>
        </LinearGradient>
      </View> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: StatusBar.currentHeight || 44,
    paddingBottom: 30,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backButtonContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    fontSize: 28,
    fontWeight: "300",
    color: "white",
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: 0.2,
    color: "white",
  },
  headerSubtitle: {
    fontSize: 16,
    marginTop: 2,
    fontWeight: "500",
    color: "rgba(255, 255, 255, 0.8)",
  },
  placeholder: {
    width: 40,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 0,
    paddingBottom: 20,
    marginTop: -20,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "white",
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    gap: 12,
  },
  searchIcon: {
    fontSize: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: "System",
  },
  clearButton: {
    padding: 4,
  },
  clearIcon: {
    fontSize: 16,
    color: "#666",
  },
  listContainer: {
    padding: 20,
    paddingTop: 0,
  },
  // New category style like in dashboard
  categoryItem: {
    width: (width - 80) / 2,
    height: 120,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    margin: 5,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2A2A2A",
    textAlign: "center",
  },
  categoryEmoji: {
    fontSize: 28,
  },
  categoryCount: {
    fontSize: 11,
    color: "#666666",
    fontWeight: "500",
  },
  section: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },
  seeAll: {
    fontSize: 16,
    fontWeight: "600",
  },
  categoriesList: {
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  banner: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 8,
  },
  bannerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    marginBottom: 12,
  },
  bannerButton: {
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  bannerButtonText: {
    color: "#667eea",
    fontWeight: "bold",
    fontSize: 14,
  },
  bannerImageContainer: {
    width: 80,
    height: 80,
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    borderRadius: 40,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 80,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  emptyIcon: {
    fontSize: 32,
    opacity: 0.6,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 20,
  },
});
