import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

const COLORS = {
  navBg: '#1F355C',
  activeBg: '#1A2782',
  accent: '#2DC2A9',
  text: '#ffffff',
};

export type NavKey = 'home' | 'favorites' | 'search' | 'profile';

type NavItem = {
  key: NavKey;
  icon: string;
  label: string;
};

const ITEMS: NavItem[] = [
  { key: 'home', icon: '🏠', label: 'Home' },
  { key: 'favorites', icon: '🤍', label: 'Favorieten' },
  { key: 'search', icon: '🔍', label: 'Zoeken' },
  { key: 'profile', icon: '👤', label: 'Profiel' },
];

type Props = {
  active: NavKey;
  onPress: (key: NavKey) => void;
  favoritesCount?: number;
  profileCount?: number;
};

export function TopRightNavBar({ active, onPress, favoritesCount, profileCount }: Props) {

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <View style={styles.pill}>
        <View style={styles.accentLine} />
        <View style={styles.row}>
          {ITEMS.map((item) => {
            const isActive = item.key === active;
            const badge =
              item.key === 'favorites'
                ? favoritesCount
                : item.key === 'profile'
                ? profileCount
                : undefined;
            return (
              <Pressable
                key={item.key}
                onPress={() => onPress(item.key)}
                style={[styles.item, isActive ? styles.itemActive : null]}
                accessibilityRole="button"
              >
                <Text style={styles.icon}>{item.icon}</Text>
                <Text style={styles.label}>{item.label}</Text>
                {badge && badge > 0 ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {badge > 9 ? '9+' : badge}
                    </Text>
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: Platform.OS === 'web' ? 'fixed' : 'absolute',
    top: 16,
    right: 16,
    zIndex: 9999,
    elevation: 9999,
  },
  pill: {
    backgroundColor: COLORS.navBg,
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  accentLine: {
    height: 2,
    backgroundColor: COLORS.accent,
  },
  row: {
    flexDirection: 'row',
    padding: 6,
    gap: 6,
  },
  item: {
    width: 66,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    backgroundColor: COLORS.activeBg,
  },
  icon: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 16,
  },
  label: {
    marginTop: 3,
    fontSize: 10,
    color: COLORS.text,
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 4,
    minWidth: 14,
    height: 14,
    borderRadius: 999,
    paddingHorizontal: 2,
    backgroundColor: '#2DC2A9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#062A26',
    fontSize: 9,
    fontWeight: '700',
  },
});

