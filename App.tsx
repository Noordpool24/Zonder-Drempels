import { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MapView } from './src/components';
import 'react-native-url-polyfill/auto';
import type { Poi } from './src/data/pois';
import { PlaceDetailsSheet } from './src/components/PlaceDetailsSheet';
import { TopRightNavBar, type NavKey } from './src/components/TopRightNavBar';
import { ProfileOverlay } from './src/components/ProfileOverlay';
import { POIS } from './src/data/pois';

type Review = {
  id: string;
  restaurantId: number;
  rating: number;
  text: string;
};

type RestaurantPhotoInput = {
  entrance?: string;
  toilet?: string;
};

export default function App() {
  useEffect(() => {
    // Here we could initialize Supabase later (auth, storage, etc.)
  }, []);

  const [openPois, setOpenPois] = useState<Poi[]>([]);
  const cardsScrollRef = useRef<ScrollView | null>(null);
  const [activeTab, setActiveTab] = useState<NavKey>('home');
  const [activePage, setActivePage] = useState<'map' | 'profile'>('map');
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Poi[]>([]);
  const [mapCenter, setMapCenter] = useState<{ latitude: number; longitude: number } | undefined>(
    undefined
  );
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [savedLocationIds, setSavedLocationIds] = useState<number[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [userPhotos, setUserPhotos] = useState<Record<number, RestaurantPhotoInput>>({});

  const handleSelectPoi = (poi: Poi) => {
    setOpenPois((prev) => {
      const existingIndex = prev.findIndex((p) => p.id === poi.id);
      if (existingIndex !== -1) {
        const next = [...prev];
        const [existing] = next.splice(existingIndex, 1);
        next.push(existing);
        return next;
      }
      return [...prev, poi];
    });
  };

  const handleClosePoi = (id: number) => {
    setOpenPois((prev) => prev.filter((p) => p.id !== id));
  };

  const handleToggleFavorite = (restaurantId: number) => {
    setFavoriteIds((prev) =>
      prev.includes(restaurantId)
        ? prev.filter((id) => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  const handleToggleSavedLocation = (restaurantId: number) => {
    setSavedLocationIds((prev) =>
      prev.includes(restaurantId)
        ? prev.filter((id) => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  const handleAddReview = (input: Omit<Review, 'id'>) => {
    setReviews((prev) => [
      ...prev,
      { id: `${Date.now()}-${prev.length}`, ...input },
    ]);
  };

  const handleDeleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const handleUpdatePhotos = (restaurantId: number, photos: RestaurantPhotoInput) => {
    setUserPhotos((prev) => ({
      ...prev,
      [restaurantId]: {
        ...(prev[restaurantId] ?? {}),
        ...photos,
      },
    }));
  };

  useEffect(() => {
    if (openPois.length === 0) return;
    const scrollView = cardsScrollRef.current;
    if (!scrollView) return;
    const timeout = setTimeout(() => {
      scrollView.scrollToEnd({ animated: true });
    }, 50);
    return () => clearTimeout(timeout);
  }, [openPois.length]);

  useEffect(() => {
    if (!searchVisible || !searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    setSearchResults(
      POIS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q)
      )
    );
  }, [searchQuery, searchVisible]);

  const handleNavPress = (key: NavKey) => {
    setActiveTab(key);
    if (key === 'search') {
      setSearchVisible(true);
      setActivePage('map');
    } else {
      setSearchVisible(false);
      setSearchQuery('');
      setSearchResults([]);
    }
    if (key === 'profile') {
      setActivePage('profile');
    } else {
      setActivePage('map');
    }
  };

  const displayPois = searchVisible && searchQuery.trim() ? searchResults : POIS;

  const favoritePois = POIS.filter((p) => favoriteIds.includes(p.id));
  const savedLocationPois = POIS.filter((p) => savedLocationIds.includes(p.id));
  const profileBadgeCount =
    reviews.length + savedLocationIds.length + Object.keys(userPhotos).length;

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.appTitle}>Zonder Drempels</Text>
        <Text style={styles.subtitle}>Toegankelijke plekken in Breda</Text>
      </View>
      <View style={styles.mapContainer}>
        <MapView
          onSelectPoi={handleSelectPoi}
          pois={displayPois}
          center={mapCenter}
        />
        <TopRightNavBar
          active={activeTab}
          onPress={handleNavPress}
          favoritesCount={favoriteIds.length}
          profileCount={profileBadgeCount}
        />
        {searchVisible && (
          <View style={styles.searchOverlay}>
            <View style={styles.searchBar}>
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Zoek restaurant..."
                placeholderTextColor="rgba(200,237,244,0.7)"
                style={styles.searchInput}
              />
              <Pressable
                onPress={() => {
                  setSearchVisible(false);
                  setSearchQuery('');
                  setSearchResults([]);
                  setActiveTab('home');
                  setMapCenter(undefined);
                }}
                style={styles.searchClose}
                hitSlop={8}
              >
                <Text style={styles.searchCloseText}>×</Text>
              </Pressable>
            </View>
            {searchQuery.trim().length > 0 && (
              <View style={styles.searchResults}>
                {searchResults.length === 0 ? (
                  <Text style={styles.searchEmpty}>Geen resultaten gevonden</Text>
                ) : (
                  searchResults.map((poi) => (
                    <Pressable
                      key={poi.id}
                      onPress={() => {
                        setMapCenter({ latitude: poi.latitude, longitude: poi.longitude });
                        handleSelectPoi(poi);
                      }}
                      style={styles.searchResultItem}
                    >
                      <Text style={styles.searchResultTitle}>{poi.name}</Text>
                      <Text style={styles.searchResultSubtitle}>{poi.address}</Text>
                    </Pressable>
                  ))
                )}
              </View>
            )}
          </View>
        )}
      </View>
      {openPois.length > 0 && (
        <View style={styles.cardsStrip}>
          <ScrollView
            ref={cardsScrollRef}
            horizontal
            contentContainerStyle={styles.cardsRow}
            showsHorizontalScrollIndicator={false}
          >
            {openPois.map((poi) => (
              <PlaceDetailsSheet
                key={poi.id}
                poi={poi}
                onClose={() => handleClosePoi(poi.id)}
                isFavorite={favoriteIds.includes(poi.id)}
                isSaved={savedLocationIds.includes(poi.id)}
                onToggleFavorite={handleToggleFavorite}
                onToggleSaved={handleToggleSavedLocation}
                userPhotos={userPhotos[poi.id]}
              />
            ))}
          </ScrollView>
        </View>
      )}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Tik op een pin voor meer informatie.
        </Text>
      </View>
      <ProfileOverlay
        visible={activePage === 'profile'}
        reviews={reviews}
        onAddReview={handleAddReview}
        onDeleteReview={handleDeleteReview}
        favorites={favoritePois}
        onRemoveFavorite={handleToggleFavorite}
        onSelectFavorite={(id) => {
          const poi = POIS.find((p) => p.id === id);
          if (poi) {
            setActivePage('map');
            setActiveTab('home');
            setMapCenter({ latitude: poi.latitude, longitude: poi.longitude });
            handleSelectPoi(poi);
          }
        }}
        savedLocations={savedLocationPois}
        onRemoveSaved={handleToggleSavedLocation}
        onSelectSaved={(id) => {
          const poi = POIS.find((p) => p.id === id);
          if (poi) {
            setActivePage('map');
            setActiveTab('home');
            setMapCenter({ latitude: poi.latitude, longitude: poi.longitude });
            handleSelectPoi(poi);
          }
        }}
        userPhotos={userPhotos}
        onUpdatePhotos={handleUpdatePhotos}
        onSelectSuggestion={(id) => {
          const poi = POIS.find((p) => p.id === id);
          if (poi) {
            setActivePage('map');
            setActiveTab('home');
            setMapCenter({ latitude: poi.latitude, longitude: poi.longitude });
            handleSelectPoi(poi);
          }
        }}
        onClose={() => {
          setActivePage('map');
          setActiveTab('home');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1F355C',
  },
  header: {
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: '#1A2782',
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#C8EDF4',
  },
  mapContainer: {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  cardsStrip: {
    height: 460,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  cardsRow: {
    paddingRight: 10,
  },
  searchOverlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    zIndex: 1000,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F355C',
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#2DC2A9',
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 13,
  },
  searchClose: {
    marginLeft: 8,
    width: 24,
    height: 24,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A2782',
  },
  searchCloseText: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 18,
    fontWeight: '700',
  },
  searchResults: {
    marginTop: 6,
    borderRadius: 12,
    backgroundColor: '#1A2782',
    maxHeight: 220,
    paddingVertical: 4,
  },
  searchEmpty: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#C8EDF4',
    fontSize: 12,
  },
  searchResultItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(200,237,244,0.2)',
  },
  searchResultTitle: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  searchResultSubtitle: {
    color: '#C8EDF4',
    fontSize: 11,
    marginTop: 2,
  },
  footer: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#1A2782',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#2DC2A9',
  },
  footerText: {
    fontSize: 12,
    color: '#C8EDF4',
    textAlign: 'center',
  },
});
