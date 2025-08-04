import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useAuth } from "@/contexts/AuthContext";
import { useThemeColor } from "@/hooks/useThemeColor";
import {
  FavoriteProduct,
  getFavoriteIds,
  toggleFavorite,
} from "@/utils/favorites";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Pressable,
  RefreshControl,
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

const furnitureCategories = [
  {
    id: 1,
    title: "Living Room",
    icon: "🛋️",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    count: 245,
  },
  {
    id: 2,
    title: "Bedroom",
    icon: "🛏️",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&h=200&fit=crop",
    count: 189,
  },
  {
    id: 3,
    title: "Dining",
    icon: "🍽️",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
    count: 156,
  },
  {
    id: 4,
    title: "Office",
    icon: "💼",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&h=200&fit=crop",
    count: 98,
  },
  {
    id: 5,
    title: "Storage",
    icon: "�",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop",
    count: 67,
  },
  {
    id: 6,
    title: "Lighting",
    icon: "✨",
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=300&h=200&fit=crop",
    count: 134,
  },
];

const featuredProducts = [
  {
    id: 1,
    name: "Modern Luxury Sofa Set",
    price: 899,
    originalPrice: 1299,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 124,
    discount: 30,
    isFavorite: false,
    category: "Living Room",
    description: "Premium quality modern sofa with memory foam cushioning",
    inStock: true,
    stockCount: 12,
  },
  {
    id: 2,
    name: "Elegant Oak Dining Table",
    price: 599,
    originalPrice: 799,
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 89,
    discount: 25,
    isFavorite: false,
    category: "Dining",
    description: "Solid oak dining table with modern finish",
    inStock: true,
    stockCount: 8,
  },
  {
    id: 3,
    name: "Luxury King Bed Frame",
    price: 1299,
    originalPrice: 1599,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 67,
    discount: 20,
    isFavorite: false,
    category: "Bedroom",
    description: "King size bed frame with upholstered headboard",
    inStock: true,
    stockCount: 5,
  },
  {
    id: 4,
    name: "Executive Office Chair",
    price: 399,
    originalPrice: 549,
    image:
      "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 156,
    discount: 27,
    isFavorite: false,
    category: "Office",
    description: "Ergonomic office chair with lumbar support",
    inStock: true,
    stockCount: 15,
  },
];

const trendingProducts = [
  {
    id: 5,
    name: "Scandinavian Coffee Table",
    price: 299,
    originalPrice: 399,
    image:
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=400&fit=crop",
    rating: 4.5,
    reviews: 78,
    discount: 25,
    isFavorite: false,
    category: "Living Room",
    description: "Minimalist Scandinavian design coffee table",
    inStock: true,
    stockCount: 20,
  },
  {
    id: 6,
    name: "Modern Bookshelf",
    price: 199,
    originalPrice: 299,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 4.4,
    reviews: 45,
    discount: 33,
    isFavorite: false,
    category: "Storage",
    description: "5-tier modern bookshelf with clean lines",
    inStock: false,
    stockCount: 0,
  },
];

const recommendedProducts = [
  {
    id: 7,
    name: "Leather Accent Chair",
    price: 499,
    originalPrice: 699,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 56,
    discount: 28,
    isFavorite: false,
    category: "Living Room",
    description: "Premium leather accent chair with wooden legs",
    inStock: true,
    stockCount: 7,
  },
  {
    id: 8,
    name: "Modern Floor Lamp",
    price: 149,
    originalPrice: 199,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 38,
    discount: 25,
    isFavorite: false,
    category: "Lighting",
    description: "Adjustable modern floor lamp with metal finish",
    inStock: true,
    stockCount: 15,
  },
  {
    id: 9,
    name: "Wooden Nightstand",
    price: 179,
    originalPrice: 229,
    image:
      "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 42,
    discount: 22,
    isFavorite: false,
    category: "Bedroom",
    description: "Solid wood nightstand with drawer and open shelf",
    inStock: true,
    stockCount: 9,
  },
];

export default function DashboardScreen() {
  const { user, signOut } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [favoriteProducts, setFavoriteProducts] = useState<number[]>([]);
  const [products, setProducts] = useState([
    ...featuredProducts,
    ...trendingProducts,
    ...recommendedProducts,
  ]);

  const backgroundColor = useThemeColor(
    { light: "#fafbfc", dark: "#0f0f23" },
    "background"
  );
  const tintColor = useThemeColor(
    { light: "#6366f1", dark: "#818cf8" },
    "tint"
  );
  const textColor = useThemeColor(
    { light: "#1f2937", dark: "#f9fafb" },
    "text"
  );
  const cardColor = useThemeColor(
    { light: "#ffffff", dark: "#1e1e2e" },
    "background"
  );

  useEffect(() => {
    // Check if user is authenticated
    if (!user) {
      router.replace("/(auth)");
    }
    // Load favorite IDs
    loadFavoriteIds();
  }, [user]);

  const loadFavoriteIds = async () => {
    try {
      const favoriteIds = await getFavoriteIds();
      setFavoriteProducts(favoriteIds);

      // Update products with favorite status
      setProducts((prevProducts) =>
        prevProducts.map((product) => ({
          ...product,
          isFavorite: favoriteIds.includes(product.id),
        }))
      );
    } catch (error) {
      console.error("Error loading favorite IDs:", error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const handleLogout = async () => {
    try {
      await signOut();
      router.replace("/(auth)");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleProductPress = (product: any) => {
    router.push({
      pathname: "/product-detail",
      params: {
        productId: product.id,
        productData: JSON.stringify(product),
      },
    });
  };

  const handleCategoryPress = (category: any) => {
    // Navigate directly to products page with the exact category name
    router.push({
      pathname: "/products",
      params: {
        category: category.title,
        categoryId: category.id.toString(),
        showAll: "true",
        filter: "category",
      },
    });
  };

  const handleFavoritePress = async (productId: number) => {
    // Find the product from the current products list
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    try {
      // Create a FavoriteProduct object
      const favoriteProduct: FavoriteProduct = {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        rating: product.rating,
        reviews: product.reviews,
        discount: product.discount,
        category: product.category,
        description: product.description,
        inStock: product.inStock,
        stockCount: product.stockCount,
        dateAdded: new Date().toISOString(),
      };

      // Toggle favorite status
      const isFavorite = await toggleFavorite(favoriteProduct);

      // Update local state
      setFavoriteProducts((prev) =>
        isFavorite
          ? [...prev, productId]
          : prev.filter((id) => id !== productId)
      );

      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === productId ? { ...product, isFavorite } : product
        )
      );
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  const handleSearchPress = () => {
    if (searchQuery.trim()) {
      router.push({
        pathname: "/products",
        params: { search: searchQuery },
      });
    }
  };

  const getUserDisplayName = () => {
    if (user?.displayName) return user.displayName;
    if (user?.email) return user.email.split("@")[0];
    return "User";
  };

  const UserProfileModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={showUserModal}
      onRequestClose={() => setShowUserModal(false)}
    >
      <Pressable
        style={styles.modalOverlay}
        onPress={() => setShowUserModal(false)}
      >
        <View style={[styles.modalContent, { backgroundColor }]}>
          <View style={styles.modalHandle} />

          {/* User Info Section */}
          <View style={styles.userInfoSection}>
            <View
              style={[styles.userAvatar, { backgroundColor: tintColor + "20" }]}
            >
              <Text style={[styles.userAvatarText, { color: tintColor }]}>
                {getUserDisplayName().charAt(0).toUpperCase()}
              </Text>
            </View>
            <ThemedText type="subtitle" style={styles.userName}>
              {getUserDisplayName()}
            </ThemedText>
            <ThemedText style={styles.userEmail}>{user?.email}</ThemedText>
          </View>

          {/* Menu Options */}
          <View style={styles.menuOptions}>
            <TouchableOpacity
              style={[styles.menuOption, { backgroundColor: cardColor }]}
              onPress={() => {
                setShowUserModal(false);
                // Navigate to profile (placeholder)
                console.log("Navigate to profile");
              }}
            >
              <Ionicons name="person-outline" size={24} color={tintColor} />
              <ThemedText style={styles.menuOptionText}>
                Profile Settings
              </ThemedText>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={textColor + "60"}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.menuOption, { backgroundColor: cardColor }]}
              onPress={() => {
                setShowUserModal(false);
                router.push("/favorites");
              }}
            >
              <Ionicons name="heart-outline" size={24} color={tintColor} />
              <ThemedText style={styles.menuOptionText}>
                My Favorites
              </ThemedText>
              <View style={styles.favoriteCount}>
                <Text style={styles.favoriteCountText}>
                  {favoriteProducts.length}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.menuOption, { backgroundColor: cardColor }]}
              onPress={() => {
                setShowUserModal(false);
                router.push("/orders");
              }}
            >
              <Ionicons name="bag-outline" size={24} color={tintColor} />
              <ThemedText style={styles.menuOptionText}>My Orders</ThemedText>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={textColor + "60"}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.menuOption, { backgroundColor: cardColor }]}
              onPress={() => {
                setShowUserModal(false);
                // Settings logic
              }}
            >
              <Ionicons name="settings-outline" size={24} color={tintColor} />
              <ThemedText style={styles.menuOptionText}>Settings</ThemedText>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={textColor + "60"}
              />
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            style={[styles.logoutButton, { borderColor: "#ff4757" }]}
            onPress={() => {
              setShowUserModal(false);
              handleLogout();
            }}
          >
            <Ionicons name="log-out-outline" size={24} color="#ff4757" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );

  const ProductCard = ({
    item,
    horizontal = false,
  }: {
    item: any;
    horizontal?: boolean;
  }) => (
    <TouchableOpacity
      style={[styles.productCard, horizontal && styles.horizontalProductCard]}
      onPress={() => handleProductPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.productImageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
          resizeMode="cover"
        />

        {/* Favorite Button */}
        <TouchableOpacity
          style={styles.heartButton}
          onPress={(e) => {
            e.stopPropagation();
            handleFavoritePress(item.id);
          }}
        >
          <Ionicons
            name={
              favoriteProducts.includes(item.id) ? "heart" : "heart-outline"
            }
            size={20}
            color={favoriteProducts.includes(item.id) ? "#ff4757" : "#ddd"}
          />
        </TouchableOpacity>

        {/* Quick Order Button */}
        <TouchableOpacity
          style={styles.orderButton}
          onPress={(e) => {
            e.stopPropagation();
            router.push({
              pathname: "/cart",
              params: { productId: item.id },
            });
          }}
        >
          <Ionicons name="bag-outline" size={20} color="#FDC830" />
        </TouchableOpacity>

        {/* Discount Badge */}
        {item.discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{item.discount}% OFF</Text>
          </View>
        )}

        {/* Stock Status */}
        {!item.inStock && (
          <View style={styles.outOfStockOverlay}>
            <Text style={styles.outOfStockText}>Out of Stock</Text>
          </View>
        )}
      </View>

      <View style={styles.productInfo}>
        <ThemedText style={styles.productName} numberOfLines={2}>
          {item.name}
        </ThemedText>
        <ThemedText style={styles.productCategory}>{item.category}</ThemedText>

        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: "#FDC830" }]}>
            ${item.price}
          </Text>
          {item.originalPrice && (
            <Text style={styles.originalPrice}>${item.originalPrice}</Text>
          )}
        </View>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const CategoryCard = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      activeOpacity={0.6}
      onPress={() => handleCategoryPress(item)}
    >
      <View style={styles.categoryCardContent}>
        <View style={styles.categoryIconContainer}>
          <Text style={styles.categoryIcon}>{item.icon}</Text>
        </View>
        <View style={styles.categoryTextContainer}>
          <ThemedText style={styles.categoryTitle}>{item.title}</ThemedText>
          <View style={styles.categoryCountRow}>
            <Ionicons
              name="grid-outline"
              size={12}
              color="#6366f180"
              style={{ marginRight: 4 }}
            />
            <ThemedText style={styles.categoryCount}>
              {item.count} items
            </ThemedText>
          </View>
        </View>
        <View style={styles.viewProductsBtn}>
          {/* <ThemedText
            style={{
              color: "#6366f1",
              fontSize: 12,
              fontWeight: "600",
              marginRight: 2,
            }}
          >
            View
          </ThemedText> */}
          <Ionicons name="chevron-forward" size={16} color="#6366f1" />
        </View>
      </View>
    </TouchableOpacity>
  );

  if (!user) {
    return null; // Will redirect to auth
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <StatusBar barStyle="dark-content" backgroundColor={backgroundColor} />

      {/* Header */}
      <ThemedView style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <ThemedText style={styles.greeting}>Welcome back,</ThemedText>
            <ThemedText type="subtitle" style={styles.userName}>
              {getUserDisplayName()}! 👋
            </ThemedText>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerIconButton}
              onPress={() => router.push("/favorites")}
            >
              <Ionicons name="heart" size={24} color="#FDC830" />
              {favoriteProducts.length > 0 && (
                <View style={styles.headerBadge}>
                  <Text style={styles.headerBadgeText}>
                    {favoriteProducts.length}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.headerIconButton}
              onPress={() => router.push("/orders")}
            >
              <Ionicons name="bag" size={24} color="#FDC830" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => setShowUserModal(true)}
            >
              <View
                style={[styles.profileIcon, { backgroundColor: "#FDC830" }]}
              >
                <Text style={[styles.profileIconText, { color: "white" }]}>
                  {getUserDisplayName().charAt(0).toUpperCase()}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ThemedView>

      <UserProfileModal />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Search Bar */}
        <ThemedView style={styles.searchSection}>
          <View style={[styles.searchBar, { backgroundColor: cardColor }]}>
            <Ionicons name="search" size={20} color={textColor + "60"} />
            <TextInput
              style={[styles.searchInput, { color: textColor }]}
              placeholder="Search furniture..."
              placeholderTextColor={textColor + "60"}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearchPress}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color={textColor + "60"}
                />
              </TouchableOpacity>
            )}
          </View>
        </ThemedView>

        {/* Categories Section */}
        <ThemedView style={styles.categoriesSection}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Categories
            </ThemedText>
            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() => router.push("/categories")}
            >
              <ThemedText style={[styles.seeAllText, { color: "white" }]}>
                See All
              </ThemedText>
              <Ionicons
                name="arrow-forward"
                size={14}
                color="white"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>

          <FlatList
            data={furnitureCategories}
            renderItem={({ item }) => <CategoryCard item={item} />}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </ThemedView>

        {/* Featured Products */}
        <ThemedView style={styles.featuredSection}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Featured Products
            </ThemedText>
            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() => router.push("/products")}
            >
              <ThemedText style={[styles.seeAllText, { color: "white" }]}>
                View All
              </ThemedText>
              <Ionicons
                name="arrow-forward"
                size={14}
                color="white"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>

          <FlatList
            data={featuredProducts}
            renderItem={({ item }) => <ProductCard item={item} />}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
          />
        </ThemedView>

        {/* Trending Now */}
        <ThemedView style={styles.trendingSection}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Trending Now 🔥
            </ThemedText>
            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() =>
                router.push({
                  pathname: "/products",
                  params: { trending: "true" },
                })
              }
            >
              <ThemedText style={[styles.seeAllText, { color: "white" }]}>
                See All
              </ThemedText>
              <Ionicons
                name="arrow-forward"
                size={14}
                color="white"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.trendingGrid}>
            {trendingProducts.map((item) => (
              <ProductCard key={item.id} item={item} horizontal />
            ))}
          </View>
        </ThemedView>

        {/* Limited Time Deals */}
        <ThemedView style={styles.dealsSection}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Limited Time Deals ⏱️
            </ThemedText>
            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() =>
                router.push({
                  pathname: "/products",
                  params: { deals: "true" },
                })
              }
            >
              <ThemedText style={[styles.seeAllText, { color: "white" }]}>
                View All
              </ThemedText>
              <Ionicons
                name="arrow-forward"
                size={14}
                color="white"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.dealBanner}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=300&fit=crop",
              }}
              style={styles.dealBannerImage}
            />
            <View style={styles.dealBannerOverlay}>
              <Text style={styles.dealBannerTitle}>Summer Sale</Text>
              <Text style={styles.dealBannerSubtitle}>Up to 50% Off</Text>
              <TouchableOpacity
                style={styles.dealBannerButton}
                onPress={() =>
                  router.push({
                    pathname: "/products",
                    params: { promotion: "summer-sale" },
                  })
                }
              >
                <Text style={styles.dealBannerButtonText}>Shop Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ThemedView>

        {/* Quick Actions */}
        {/* Recommended For You */}
        <ThemedView style={styles.recommendedSection}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Recommended For You ✨
            </ThemedText>
            <TouchableOpacity
              style={styles.seeAllButton}
              onPress={() =>
                router.push({
                  pathname: "/products",
                  params: { recommended: "true" },
                })
              }
            >
              <ThemedText style={[styles.seeAllText, { color: "white" }]}>
                View All
              </ThemedText>
              <Ionicons
                name="arrow-forward"
                size={14}
                color="white"
                style={{ marginLeft: 4 }}
              />
            </TouchableOpacity>
          </View>

          <FlatList
            data={recommendedProducts}
            renderItem={({ item }) => <ProductCard item={item} />}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
          />
        </ThemedView>

        {/* Quick Actions */}
        <ThemedView style={styles.quickActionsSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Quick Access
          </ThemedText>

          <View style={styles.quickActionsGrid}>
            <TouchableOpacity
              style={[styles.quickActionCard, { backgroundColor: "#242424" }]}
              onPress={() => router.push("/favorites")}
            >
              <Ionicons name="heart" size={24} color="#ff4757" />
              <ThemedText style={styles.quickActionText}>Favorites</ThemedText>
              <ThemedText style={styles.quickActionCount}>
                {favoriteProducts.length} items
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickActionCard, { backgroundColor: "#242424" }]}
              onPress={() => router.push("/orders")}
            >
              <Ionicons name="bag" size={24} color="#FDC830" />
              <ThemedText style={styles.quickActionText}>Orders</ThemedText>
              <ThemedText style={styles.quickActionCount}>
                View history
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickActionCard, { backgroundColor: "#242424" }]}
              onPress={() => console.log("Navigate to support")}
            >
              <Ionicons name="headset" size={24} color="#2ed573" />
              <ThemedText style={styles.quickActionText}>Support</ThemedText>
              <ThemedText style={styles.quickActionCount}>Get help</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.quickActionCard, { backgroundColor: "#242424" }]}
              onPress={() =>
                router.push({
                  pathname: "/products",
                  params: { deals: "true" },
                })
              }
            >
              <Ionicons name="gift" size={24} color="#ffa502" />
              <ThemedText style={styles.quickActionText}>Deals</ThemedText>
              <ThemedText style={styles.quickActionCount}>Save more</ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0, 0, 0, 0.05)",
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    backgroundColor: "#191919",
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerLeft: {
    flex: 1,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(253, 200, 48, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#ff4757",
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#191919",
  },
  headerBadgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  greeting: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 2,
    color: "#FDC830",
  },
  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FDC830",
  },
  profileButton: {
    padding: 4,
  },
  profileIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  profileIconText: {
    fontSize: 18,
    fontWeight: "600",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    paddingBottom: 40,
    elevation: 10,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    maxHeight: "80%",
  },
  modalHandle: {
    width: 50,
    height: 5,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 20,
  },
  userInfoSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  userAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  userAvatarText: {
    fontSize: 32,
    fontWeight: "700",
  },
  userEmail: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 4,
  },
  menuOptions: {
    gap: 12,
  },
  menuOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    elevation: 1,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  menuOptionText: {
    flex: 1,
    marginLeft: 16,
    fontSize: 16,
    fontWeight: "500",
  },
  favoriteCount: {
    backgroundColor: "#ff4757",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  favoriteCountText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    marginTop: 20,
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#ff4757",
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // Search Section
  searchSection: {
    padding: 20,
    backgroundColor: "#191919",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    paddingVertical: 0,
  },

  // Categories
  categoriesSection: {
    paddingHorizontal: 20,
    
    // marginBottom: 16,
    paddingBottom: 16,
    backgroundColor: "#191919",
  },
  sectionHeader: {
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
  },
  seeAllButton: {
    backgroundColor: "#FDC830",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "700",
  },
  categoriesList: {
    paddingRight: 20,
  },
  categoryCard: {
    marginRight: 16,
    width: 240,
    height: 80,
    backgroundColor: "white",
    borderRadius: 16,
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "white",
  },
  categoryCardContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  categoryIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#6366f118",
    marginRight: 15,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    transform: [{ rotateX: "10deg" }, { rotateZ: "5deg" }],
    borderWidth: 1,
    borderColor: "#6366f130",
  },
  categoryIcon: {
    fontSize: 26,
    textShadowColor: "rgba(0, 0, 0, 0.25)",
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 2,
  },
  categoryTextContainer: {
    flex: 1,
    justifyContent: "center",
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
    color: "#1f2937",
  },
  categoryCountRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  categoryCount: {
    fontSize: 12,
    opacity: 0.6,
  },
  viewProductsBtn: {
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    borderRadius: 12,
    padding: 6,
  },
  // No longer needed styles were removed

  // Products
  featuredSection: {
    paddingHorizontal: 20,
    // marginBottom: 8,
    paddingBottom: 16,
    backgroundColor: "#191919",
  },
  productsList: {
    paddingRight: 20,
  },
  productCard: {
    width: 200,
    marginRight: 16,
    backgroundColor: "white",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  horizontalProductCard: {
    width: (width - 52) / 2,
    margin: 6,
  },
  productImageContainer: {
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: 140,
    backgroundColor: "rgba(0, 0, 0, 0.03)",
  },
  heartButton: {
    position: "absolute",
    top: 12,
    left: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  orderButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  discountBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#ff4757",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    elevation: 2,
  },
  discountText: {
    color: "white",
    fontSize: 10,
    fontWeight: "700",
  },
  outOfStockOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    paddingVertical: 6,
    alignItems: "center",
  },
  outOfStockText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  productInfo: {
    padding: 16,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
    lineHeight: 18,
  },
  productCategory: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 12,
    textDecorationLine: "line-through",
    opacity: 0.5,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
    marginRight: 4,
  },
  reviews: {
    fontSize: 12,
    opacity: 0.6,
  },

  // Trending Section
  trendingSection: {
    paddingHorizontal: 10,
    // marginBottom: 16,
    backgroundColor: "#191919",
  },
  // Recommended Section
  recommendedSection: {
    paddingHorizontal: 20,
    marginBottom: 16,
    backgroundColor: "#191919",
  },
  trendingGrid: {
    
    flexDirection: "row",
    // flexWrap: "wrap",
    
    // justifyContent: "space-between",
  },
  // Deals Section
  dealsSection: {
    // paddingHorizontal: 20,
    marginBottom: 16,
    backgroundColor: "#191919",
  },
  dealBanner: {
    position: "relative",
    height: 180,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  dealBannerImage: {
    width: "100%",
    height: "100%",
  },
  dealBannerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    padding: 20,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  dealBannerTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 8,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  dealBannerSubtitle: {
    color: "#FDC830",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  dealBannerButton: {
    backgroundColor: "#FDC830",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 24,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  dealBannerButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "700",
  },

  // Quick Actions
  quickActionsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 20,
    backgroundColor: "#191919",
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 12,
  },
  quickActionCard: {
    width: (width - 52) / 2,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 12,
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: "#333",
  },
  quickActionText: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 4,
    color: "white",
  },
  quickActionCount: {
    fontSize: 12,
    opacity: 0.7,
    color: "#FDC830",
  },
});
