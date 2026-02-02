import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';

const LIST_ITEM_COUNT = 80;

function ListItem({ index }: { index: number }) {
  return (
    <View style={styles.listItem}>
      <ThemedText type="defaultSemiBold">Item {index + 1}</ThemedText>
      <ThemedText style={styles.listItemSubtext}>
        Scroll to see the header animate with useAnimatedScrollHandler
      </ThemedText>
    </View>
  );
}

export default function ScrollListScreen() {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const floatingBadgeStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollY.value,
      [0, 100, 200],
      [1, 1.2, 0.9]
    );
    const rotate = interpolate(
      scrollY.value,
      [0, 150, 300],
      [0, 5, -5]
    );
    return {
      transform: [{ scale }, { rotate: `${rotate}deg` }],
    };
  });

  const renderItem = useCallback(
    ({ item }: { item: number }) => <ListItem index={item} />,
    []
  );

  const keyExtractor = useCallback((item: number) => `item-${item}`, []);

  const data = Array.from({ length: LIST_ITEM_COUNT }, (_, i) => i);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.floatingBadge, floatingBadgeStyle]}>
        <ThemedText style={styles.badgeText}>scrollY</ThemedText>
      </Animated.View>

      <Animated.FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  floatingBadge: {
    position: 'absolute',
    top: 100,
    right: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(255, 149, 0, 0.9)',
    borderRadius: 12,
    zIndex: 10,
  },
  badgeText: {
    color: '#fff',
    fontWeight: '600',
  },
  listContent: {
    paddingTop: 24,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  listItem: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(128, 128, 128, 0.12)',
  },
  listItemSubtext: {
    marginTop: 6,
    opacity: 0.8,
  },
});
