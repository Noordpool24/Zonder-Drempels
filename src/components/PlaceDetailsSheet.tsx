import { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Poi } from '../data/pois';
import { accessibilityData } from '../data/accessibility';
import { restaurantInfo } from '../data/restaurantInfo';
import { restaurantPhotos } from '../data/restaurantPhotos';

const COLORS = {
  bg: '#1F355C',
  text: '#ffffff',
  accent: '#2DC2A9',
  primary: '#1A2782',
  secondary: '#C8EDF4',
  negative: '#FF4D4D',
};

function yesNoColor(value: boolean) {
  return value ? COLORS.accent : COLORS.negative;
}

export type PlaceDetailsSheetProps = {
  poi: Poi | null;
  onClose: () => void;
  isFavorite?: boolean;
  isSaved?: boolean;
  onToggleFavorite?: (id: number) => void;
  onToggleSaved?: (id: number) => void;
  userPhotos?: { entrance?: string; toilet?: string };
};

export function PlaceDetailsSheet({
  poi,
  onClose,
  isFavorite,
  isSaved,
  onToggleFavorite,
  onToggleSaved,
  userPhotos,
}: PlaceDetailsSheetProps) {
  const translateY = useRef(new Animated.Value(40)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const a11y = useMemo(() => {
    if (!poi) return null;
    return accessibilityData.find((x) => x.id === poi.id) ?? null;
  }, [poi]);

  const info = useMemo(() => {
    if (!poi) return null;
    return restaurantInfo.find((x) => x.id === poi.id) ?? null;
  }, [poi]);

  const photos = useMemo(() => {
    if (!poi) return null;
    const base = restaurantPhotos.find((x) => x.id === poi.id)?.photos ?? [];
    const entrance = userPhotos?.entrance ?? base[0];
    const toilet = userPhotos?.toilet ?? base[1];
    return [entrance, toilet];
  }, [poi, userPhotos]);

  const todayKey = useMemo(() => {
    const day = new Date().getDay(); // 0=Sun..6=Sat
    // keys: monday..sunday, with Monday first
    if (day === 0) return 'sunday';
    const map = [
      'monday',
      'tuesday',
      'wednesday',
      'thursday',
      'friday',
      'saturday',
    ] as const;
    return map[day - 1];
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 220,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start();
  }, [opacity, translateY]);

  const title = poi?.name ?? '';
  const label = 'Restaurant';

  if (!poi) return null;

  const animateClose = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 40,
        duration: 180,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start(({ finished }) => {
      if (finished) onClose();
    });
  };

  return (
    <Animated.View
      style={[
        styles.sheet,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
        <View style={styles.header}>
          <View style={styles.handleRow}>
            <View style={styles.handle} />
          </View>
          <View style={styles.headerContent}>
            <View style={styles.headerText}>
              <Text style={styles.title} numberOfLines={2}>
                {title}
              </Text>
              <Text style={styles.subtitle}>{label}</Text>
            </View>
            {poi && (
              <View style={styles.headerActions}>
                <Pressable
                  onPress={() => onToggleFavorite?.(poi.id)}
                  style={styles.iconButton}
                  hitSlop={6}
                >
                  <Text style={styles.iconButtonText}>{isFavorite ? '❤️' : '🤍'}</Text>
                </Pressable>
                <Pressable
                  onPress={() => onToggleSaved?.(poi.id)}
                  style={styles.iconButton}
                  hitSlop={6}
                >
                  <Text style={styles.iconButtonText}>{isSaved ? '🔖' : '📑'}</Text>
                </Pressable>
              </View>
            )}
            <Pressable onPress={animateClose} hitSlop={12} style={styles.closeButton}>
              <Text style={styles.closeText}>×</Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Toegankelijkheid</Text>

            <View style={styles.a11yGrid}>
              <View style={styles.a11yRow}>
                <Text style={styles.a11yLabel}>Drempelvrij</Text>
                <Text style={[styles.a11yValue, { color: yesNoColor(!!a11y?.drempelvrij) }]}>
                  {a11y?.drempelvrij ? '✅ Ja' : '❌ Nee'}
                </Text>
              </View>

              <View style={styles.a11yRow}>
                <Text style={styles.a11yLabel}>Invalidentoilet aanwezig</Text>
                <Text
                  style={[
                    styles.a11yValue,
                    { color: yesNoColor(!!a11y?.invalidentoilet) },
                  ]}
                >
                  {a11y?.invalidentoilet ? '✅ Ja' : '❌ Nee'}
                </Text>
              </View>

              <View style={styles.a11yRow}>
                <Text style={styles.a11yLabel}>Gehandicaptenparkeerplaats in de buurt</Text>
                <Text style={[styles.a11yValue, { color: yesNoColor(!!a11y?.parkeren) }]}>
                  {a11y?.parkeren
                    ? `✅ Ja${a11y.parkerenAfstand != null ? ` • ${a11y.parkerenAfstand}m` : ''}`
                    : '❌ Nee'}
                </Text>
              </View>

              <View style={styles.a11yRow}>
                <Text style={styles.a11yLabel}>Ruime paden</Text>
                <Text style={[styles.a11yValue, { color: yesNoColor(!!a11y?.ruimePaden) }]}>
                  {a11y?.ruimePaden ? '✅ Ja' : '❌ Nee'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Foto’s</Text>
            <View style={styles.photoRow}>
              <View style={styles.photoCard}>
                <Text style={styles.photoLabel}>Ingang</Text>
                {photos?.[0] ? (
                  <View style={styles.photoImageWrap}>
                    <Image
                      source={{ uri: photos[0] }}
                      style={styles.photoImage}
                      resizeMode="cover"
                    />
                  </View>
                ) : (
                  <View style={styles.photoPlaceholder}>
                    <Text style={styles.photoPlaceholderText}>
                      Nog geen foto beschikbaar
                    </Text>
                  </View>
                )}
              </View>
              <View style={styles.photoCard}>
                <Text style={styles.photoLabel}>Toilet</Text>
                {photos?.[1] ? (
                  <View style={styles.photoImageWrap}>
                    <Image
                      source={{ uri: photos[1] }}
                      style={styles.photoImage}
                      resizeMode="cover"
                    />
                  </View>
                ) : (
                  <View style={styles.photoPlaceholder}>
                    <Text style={styles.photoPlaceholderText}>
                      Nog geen foto beschikbaar
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact &amp; Info</Text>

            <Pressable
              disabled={!info?.phone}
              onPress={() => {
                if (!info?.phone) return;
                const url = `tel:${info.phone.replace(/\s/g, '')}`;
                Linking.openURL(url).catch(() => {});
              }}
              style={({ pressed }) => [
                styles.infoRow,
                pressed ? styles.pressed : null,
              ]}
            >
              <Text style={styles.infoIcon}>📞</Text>
              <Text style={styles.infoLabel}>
                {info?.phone ?? 'Geen telefoonnummer beschikbaar'}
              </Text>
            </Pressable>

            <Pressable
              disabled={!info?.website}
              onPress={() => {
                if (!info?.website) return;
                Linking.openURL(info.website).catch(() => {});
              }}
              style={({ pressed }) => [
                styles.infoRow,
                pressed ? styles.pressed : null,
              ]}
            >
              <Text style={styles.infoIcon}>🌐</Text>
              <Text style={styles.infoLabel}>
                {info?.website ?? 'Geen website beschikbaar'}
              </Text>
            </Pressable>

            <View style={styles.hoursBlock}>
              <View style={styles.hoursHeader}>
                <Text style={styles.infoIcon}>🕐</Text>
                <Text style={styles.hoursTitle}>Openingstijden</Text>
              </View>
              {info ? (
                <View style={styles.hoursList}>
                  {[
                    ['Ma', info.hours.monday, 'monday'],
                    ['Di', info.hours.tuesday, 'tuesday'],
                    ['Wo', info.hours.wednesday, 'wednesday'],
                    ['Do', info.hours.thursday, 'thursday'],
                    ['Vr', info.hours.friday, 'friday'],
                    ['Za', info.hours.saturday, 'saturday'],
                    ['Zo', info.hours.sunday, 'sunday'],
                  ].map(([labelKey, value, key]) => {
                    const isToday = key === todayKey;
                    return (
                      <View key={key} style={styles.hoursRow}>
                        <Text
                          style={[
                            styles.hoursDay,
                            isToday ? styles.hoursToday : styles.hoursOther,
                          ]}
                        >
                          {labelKey}
                        </Text>
                        <Text
                          style={[
                            styles.hoursValue,
                            isToday ? styles.hoursToday : styles.hoursOther,
                          ]}
                        >
                          {value}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              ) : (
                <Text style={styles.hoursMissing}>Geen openingstijden beschikbaar</Text>
              )}
            </View>
          </View>
        </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    maxWidth: 320,
    width: 320,
    marginRight: 8,
    height: 440,
    backgroundColor: COLORS.bg,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.accent,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  header: {
    paddingTop: 4,
    paddingBottom: 8,
    paddingHorizontal: 12,
    backgroundColor: COLORS.bg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(200,237,244,0.18)',
  },
  handleRow: {
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handle: {
    width: 44,
    height: 4,
    borderRadius: 999,
    backgroundColor: COLORS.secondary,
    opacity: 0.7,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 8,
  },
  headerText: {
    flex: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconButton: {
    width: 30,
    height: 30,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  iconButtonText: {
    fontSize: 14,
    color: COLORS.text,
  },
  closeButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  closeText: {
    color: COLORS.text,
    fontSize: 22,
    lineHeight: 24,
    fontWeight: '700',
    marginTop: -2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
  },
  contentContainer: {
    paddingBottom: 16,
  },
  title: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 2,
    color: COLORS.secondary,
    fontSize: 12,
  },
  section: {
    marginTop: 10,
    padding: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(26,39,130,0.22)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(45,194,169,0.25)',
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 8,
  },
  a11yGrid: {
    gap: 6,
  },
  a11yRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  a11yLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 16,
    opacity: 0.95,
  },
  a11yValue: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '800',
  },
  photoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  photoCard: {
    flex: 1,
    gap: 8,
  },
  photoLabel: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '700',
  },
  photoImageWrap: {
    height: 150,
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  photoPlaceholder: {
    height: 150,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  photoImage: {
    height: '100%',
    width: '100%',
  },
  photoPlaceholderText: {
    color: 'rgba(200,237,244,0.85)',
    fontSize: 12,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  infoIcon: {
    fontSize: 15,
    color: COLORS.accent,
  },
  infoLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: 12,
  },
  hoursBlock: {
    marginTop: 8,
  },
  hoursHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  hoursTitle: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '700',
  },
  hoursList: {
    marginTop: 2,
    gap: 1,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  hoursDay: {
    width: 30,
    fontSize: 11,
  },
  hoursValue: {
    flex: 1,
    textAlign: 'right',
    fontSize: 11,
  },
  hoursToday: {
    color: COLORS.accent,
    fontWeight: '800',
  },
  hoursOther: {
    color: COLORS.text,
    opacity: 0.7,
  },
  hoursMissing: {
    marginTop: 4,
    color: COLORS.secondary,
    fontSize: 12,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
});

