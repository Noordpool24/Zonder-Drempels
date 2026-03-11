import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { accessibilityData } from '../data/accessibility';
import { POIS, type Poi } from '../data/pois';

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

type Props = {
  visible: boolean;
  onClose: () => void;
  reviews: Review[];
  onAddReview: (input: Omit<Review, 'id'>) => void;
  onDeleteReview: (id: string) => void;
  favorites: Poi[];
  onRemoveFavorite: (id: number) => void;
  onSelectFavorite: (id: number) => void;
  savedLocations: Poi[];
  onRemoveSaved: (id: number) => void;
  onSelectSaved: (id: number) => void;
  userPhotos: Record<number, RestaurantPhotoInput>;
  onUpdatePhotos: (restaurantId: number, photos: RestaurantPhotoInput) => void;
  onSelectSuggestion: (id: number) => void;
};

export function ProfileOverlay({
  visible,
  onClose,
  reviews,
  onAddReview,
  onDeleteReview,
  favorites,
  onRemoveFavorite,
  onSelectFavorite,
  savedLocations,
  onRemoveSaved,
  onSelectSaved,
  userPhotos,
  onUpdatePhotos,
  onSelectSuggestion,
}: Props) {
  const width = Dimensions.get('window').width;
  const translateX = useRef(new Animated.Value(width)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: visible ? 0 : width,
      duration: 260,
      useNativeDriver: true,
    }).start();
  }, [visible, width, translateX]);

  if (!visible) return null;

  const [reviewRestaurantId, setReviewRestaurantId] = useState<number | null>(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const [photoRestaurantId, setPhotoRestaurantId] = useState<number | null>(null);
  const [photoType, setPhotoType] = useState<'entrance' | 'toilet'>('entrance');
  const [photoUrl, setPhotoUrl] = useState('');

  const accessibilityScore = (id: number) => {
    const a = accessibilityData.find((x) => x.id === id);
    if (!a) return 0;
    const total =
      Number(a.drempelvrij) +
      Number(a.invalidentoilet) +
      Number(a.parkeren) +
      Number(a.ruimePaden);
    return (total / 4) * 5; // 0-5 stars
  };

  const topSuggestions = [...POIS]
    .map((p) => ({
      poi: p,
      score: accessibilityScore(p.id),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <Animated.View
      style={[
        styles.overlay,
        {
          transform: [{ translateX }],
        },
      ]}
    >
      <View style={styles.header}>
        <Pressable onPress={onClose} style={styles.backButton} hitSlop={8}>
          <Text style={styles.backText}>← Terug</Text>
        </Pressable>
        <Text style={styles.title}>Profiel</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Mijn Reviews */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Mijn Reviews</Text>
          <View style={styles.sectionBody}>
            {reviews.length === 0 ? (
              <Text style={styles.bodyText}>Je hebt nog geen reviews geschreven.</Text>
            ) : (
              reviews.map((r) => {
                const restaurant = POIS.find((p) => p.id === r.restaurantId);
                return (
                  <View key={r.id} style={styles.reviewRow}>
                    <View style={styles.reviewTextWrap}>
                      <Text style={styles.reviewRestaurant}>
                        {restaurant?.name ?? 'Onbekende locatie'}
                      </Text>
                      <Text style={styles.reviewStars}>
                        {'★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)}
                      </Text>
                      <Text style={styles.reviewBody}>{r.text}</Text>
                    </View>
                    <Pressable
                      onPress={() => onDeleteReview(r.id)}
                      style={styles.reviewDelete}
                      hitSlop={6}
                    >
                      <Text style={styles.reviewDeleteText}>🗑️</Text>
                    </Pressable>
                  </View>
                );
              })
            )}
            <Pressable
              style={styles.secondaryButton}
              onPress={() => {
                setReviewRestaurantId(null);
                setReviewRating(0);
                setReviewText('');
              }}
            >
              <Text style={styles.secondaryButtonText}>＋ Review schrijven</Text>
            </Pressable>
            <View style={styles.formCard}>
              <Text style={styles.formLabel}>Restaurant</Text>
              <View style={styles.dropdown}>
                <View style={styles.dropdownList}>
                  {POIS.map((p) => (
                    <Pressable
                      key={p.id}
                      onPress={() => setReviewRestaurantId(p.id)}
                      style={styles.dropdownItem}
                    >
                      <Text style={styles.dropdownItemText}>
                        {reviewRestaurantId === p.id ? '● ' : '○ '}
                        {p.name}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <Text style={styles.formLabel}>Beoordeling</Text>
              <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Pressable
                    key={i}
                    onPress={() => setReviewRating(i)}
                    style={styles.starButton}
                  >
                    <Text style={styles.starText}>{i <= reviewRating ? '★' : '☆'}</Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.formLabel}>Review</Text>
              <View style={styles.textArea}>
                <Text style={styles.textAreaPlaceholder}>
                  {reviewText || 'Schrijf hier je ervaring...'}
                </Text>
              </View>

              <Pressable
                style={styles.primaryButton}
                onPress={() => {
                  if (!reviewRestaurantId || reviewRating === 0 || !reviewText.trim()) return;
                  onAddReview({
                    restaurantId: reviewRestaurantId,
                    rating: reviewRating,
                    text: reviewText.trim(),
                  });
                  setReviewText('');
                  setReviewRating(0);
                }}
              >
                <Text style={styles.primaryButtonText}>Opslaan</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Foto's uploaden */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Foto's uploaden</Text>
          <View style={styles.sectionBody}>
            <Text style={styles.bodyText}>
              Voeg foto's toe van ingang en toilet om anderen te helpen.
            </Text>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => {
                setPhotoRestaurantId(null);
                setPhotoType('entrance');
                setPhotoUrl('');
              }}
            >
              <Text style={styles.secondaryButtonText}>＋ Foto uploaden</Text>
            </Pressable>
            <View style={styles.formCard}>
              <Text style={styles.formLabel}>Restaurant</Text>
              <View style={styles.dropdown}>
                <View style={styles.dropdownList}>
                  {POIS.map((p) => (
                    <Pressable
                      key={p.id}
                      onPress={() => setPhotoRestaurantId(p.id)}
                      style={styles.dropdownItem}
                    >
                      <Text style={styles.dropdownItemText}>
                        {photoRestaurantId === p.id ? '● ' : '○ '}
                        {p.name}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <Text style={styles.formLabel}>Type foto</Text>
              <View style={styles.starsRow}>
                {(['entrance', 'toilet'] as const).map((t) => (
                  <Pressable
                    key={t}
                    style={styles.starButton}
                    onPress={() => setPhotoType(t)}
                  >
                    <Text style={styles.textFieldPlaceholder}>
                      {photoType === t ? '● ' : '○ '}
                      {t === 'entrance' ? 'Ingang' : 'Toilet'}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.formLabel}>Foto URL</Text>
              <View style={styles.textField}>
                <Text style={styles.textFieldPlaceholder}>
                  {photoUrl || 'Plak hier de URL van de foto'}
                </Text>
              </View>

              <Pressable
                style={styles.primaryButton}
                onPress={() => {
                  if (!photoRestaurantId || !photoUrl.trim()) return;
                  onUpdatePhotos(photoRestaurantId, {
                    [photoType]: photoUrl.trim(),
                  });
                  setPhotoUrl('');
                }}
              >
                <Text style={styles.primaryButtonText}>Opslaan</Text>
              </Pressable>
            </View>

            <View style={styles.photoGrid}>
              {Object.entries(userPhotos).map(([id, photos]) => {
                const restaurant = POIS.find((p) => p.id === Number(id));
                if (!restaurant) return null;
                return (
                  <View key={id} style={styles.photoGridItem}>
                    <Text style={styles.favoriteName}>{restaurant.name}</Text>
                    <Text style={styles.favoriteMeta}>Eigen foto's</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        {/* Favorieten */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Favorieten</Text>
          <View style={styles.sectionBody}>
            {favorites.length === 0 ? (
              <>
                <Text style={styles.bodyText}>Je hebt nog geen favorieten.</Text>
                <Text style={styles.favoriteMeta}>
                  Hint: klik op ❤️ bij een restaurant om het toe te voegen.
                </Text>
              </>
            ) : (
              favorites.map((p) => {
                const score = accessibilityScore(p.id);
                return (
                  <View key={p.id} style={styles.favoriteRow}>
                    <Pressable
                      style={styles.favoriteMain}
                      onPress={() => onSelectFavorite(p.id)}
                    >
                      <Text style={styles.favoriteName}>{p.name}</Text>
                      <Text style={styles.favoriteMeta}>
                        {'★'.repeat(Math.round(score)) +
                          '☆'.repeat(5 - Math.round(score))}{' '}
                        ({score.toFixed(1)})
                      </Text>
                    </Pressable>
                    <Pressable
                      onPress={() => onRemoveFavorite(p.id)}
                      style={styles.favoriteRemove}
                      hitSlop={6}
                    >
                      <Text style={styles.favoriteRemoveText}>✕</Text>
                    </Pressable>
                  </View>
                );
              })
            )}
          </View>
        </View>

        {/* Opgeslagen locaties */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Opgeslagen locaties</Text>
          <View style={styles.sectionBody}>
            {savedLocations.length === 0 ? (
              <>
                <Text style={styles.bodyText}>Geen opgeslagen locaties.</Text>
                <Text style={styles.favoriteMeta}>
                  Hint: klik op 🔖 bij een restaurant om het op te slaan.
                </Text>
              </>
            ) : (
              savedLocations.map((p) => (
                <View key={p.id} style={styles.favoriteRow}>
                  <Pressable
                    style={styles.favoriteMain}
                    onPress={() => onSelectSaved(p.id)}
                  >
                    <Text style={styles.favoriteName}>{p.name}</Text>
                    <Text style={styles.favoriteMeta}>{p.address}</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => onRemoveSaved(p.id)}
                    style={styles.favoriteRemove}
                    hitSlop={6}
                  >
                    <Text style={styles.favoriteRemoveText}>✕</Text>
                  </Pressable>
                </View>
              ))
            )}
          </View>
        </View>

        {/* Vergelijkbare restaurants */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Vergelijkbare restaurants</Text>
          <View style={styles.sectionBody}>
            {topSuggestions.length === 0 ? (
              <Text style={styles.bodyText}>Nog geen suggesties beschikbaar.</Text>
            ) : (
              topSuggestions.map(({ poi, score }) => (
                <View key={poi.id} style={styles.suggestionRow}>
                  <View style={styles.suggestionDot} />
                  <View style={styles.suggestionTextWrap}>
                    <Text style={styles.suggestionName}>{poi.name}</Text>
                    <Text style={styles.suggestionAddress}>
                      {'★'.repeat(Math.round(score)) +
                        '☆'.repeat(5 - Math.round(score))}{' '}
                      ({score.toFixed(1)})
                    </Text>
                    <Pressable
                      style={styles.secondaryButton}
                      onPress={() => onSelectSuggestion(poi.id)}
                    >
                      <Text style={styles.secondaryButtonText}>Bekijk op kaart</Text>
                    </Pressable>
                  </View>
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1F355C',
    zIndex: 9998,
  },
  header: {
    paddingTop: 48,
    paddingBottom: 12,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    paddingVertical: 6,
    paddingRight: 12,
  },
  backText: {
    color: '#C8EDF4',
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    flex: 1,
    textAlign: 'right',
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  contentContainer: {
    paddingBottom: 24,
    gap: 14,
  },
  sectionCard: {
    borderRadius: 14,
    backgroundColor: '#1A2782',
    padding: 14,
  },
  sectionBody: {
    marginTop: 4,
    gap: 6,
  },
  sectionTitle: {
    color: '#2DC2A9',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  bodyText: {
    color: '#ffffff',
    fontSize: 12,
    lineHeight: 18,
  },
  secondaryButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#2DC2A9',
  },
  secondaryButtonText: {
    color: '#2DC2A9',
    fontSize: 12,
    fontWeight: '600',
  },
  uploadButton: {
    marginTop: 10,
    borderRadius: 999,
    backgroundColor: '#2DC2A9',
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  uploadButtonText: {
    color: '#062A26',
    fontSize: 12,
    fontWeight: '700',
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
    gap: 8,
  },
  suggestionDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    marginTop: 6,
    backgroundColor: '#2DC2A9',
  },
  suggestionTextWrap: {
    flex: 1,
  },
  suggestionName: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  suggestionAddress: {
    color: '#C8EDF4',
    fontSize: 11,
    marginTop: 2,
  },
  reviewRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 6,
  },
  reviewTextWrap: {
    flex: 1,
  },
  reviewRestaurant: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  reviewStars: {
    color: '#2DC2A9',
    fontSize: 11,
    marginTop: 2,
  },
  reviewBody: {
    color: '#C8EDF4',
    fontSize: 11,
    marginTop: 2,
  },
  reviewDelete: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  reviewDeleteText: {
    fontSize: 14,
    color: '#FFB3B3',
  },
  formCard: {
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.18)',
    gap: 6,
  },
  formLabel: {
    color: '#C8EDF4',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },
  dropdown: {
    marginTop: 4,
  },
  dropdownButton: {
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(200,237,244,0.4)',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  dropdownButtonText: {
    color: '#ffffff',
    fontSize: 12,
  },
  dropdownList: {
    marginTop: 4,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(200,237,244,0.25)',
    backgroundColor: 'rgba(10,20,60,0.9)',
    maxHeight: 160,
  },
  dropdownItem: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(200,237,244,0.2)',
  },
  dropdownItemText: {
    color: '#ffffff',
    fontSize: 12,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 2,
  },
  starButton: {
    padding: 2,
  },
  starText: {
    fontSize: 16,
    color: '#2DC2A9',
  },
  textArea: {
    marginTop: 4,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(200,237,244,0.4)',
    padding: 8,
    minHeight: 70,
  },
  textAreaPlaceholder: {
    color: '#C8EDF4',
    fontSize: 12,
  },
  primaryButton: {
    marginTop: 8,
    borderRadius: 999,
    backgroundColor: '#2DC2A9',
    paddingVertical: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#062A26',
    fontSize: 12,
    fontWeight: '700',
  },
  textField: {
    marginTop: 4,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(200,237,244,0.4)',
    padding: 8,
  },
  textFieldPlaceholder: {
    color: '#C8EDF4',
    fontSize: 12,
  },
  favoriteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  favoriteMain: {
    flex: 1,
  },
  favoriteName: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  favoriteMeta: {
    color: '#C8EDF4',
    fontSize: 11,
    marginTop: 2,
  },
  favoriteRemove: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  favoriteRemoveText: {
    color: '#FFB3B3',
    fontSize: 13,
  },
});

