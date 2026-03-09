import {
  View,
  FlatList,
  ListRenderItem,
  StyleSheet,
  ViewStyle,
  StyleProp,
  Text,
  ActivityIndicator,
} from "react-native";
import { Photo, useFetchPhotosListInfiniteQuery } from "./api/photosApi";
import { Provider } from "react-redux";
import { store } from "./store";
import { useCallback, useMemo, useState } from "react";
import { PhotoListItem } from "./components/PhotoListItem";
import { FooterComponent } from "./components/FooterComponent";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const InfiniteScrollDemo = () => {
  const { bottom } = useSafeAreaInsets();
  const {
    hasNextPage,
    fetchNextPage,
    isFetching,
    isLoading,
    isError,
    data,
    refetch,
  } = useFetchPhotosListInfiniteQuery(undefined);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const pages = useMemo(() => {
    return data?.pages.flat();
  }, [data]);

  const renderItem: ListRenderItem<Photo> = useCallback(({ item }) => {
    return <PhotoListItem photo={item} />;
  }, []);

  const onEndReached = useCallback(() => {
    if (hasNextPage && !isFetching) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetching]);

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  }, [refetch]);

  const renderEmptyComponent = useCallback(() => {
    if (isLoading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" />
        </View>
      );
    }
    if (isError) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Failed to load photos.</Text>
        </View>
      );
    }
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>No photos available.</Text>
      </View>
    );
  }, [isLoading, isError]);

  const renderFooter = useCallback(() => {
    if (isLoading) return null;
    return <FooterComponent isFetching={isFetching} isError={isError} />;
  }, [isFetching, isError, isLoading]);

  const containerStyle: StyleProp<ViewStyle> = useMemo(() => {
    return {
      ...styles.flatlistContainer,
      paddingBottom: bottom,
    };
  }, [bottom]);

  return (
    <View style={containerStyle}>
      <FlatList
        data={pages}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.3}
        keyExtractor={(item) => item.id}
        windowSize={10}
        maxToRenderPerBatch={10}
        removeClippedSubviews={true}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmptyComponent}
        onRefresh={onRefresh}
        refreshing={isRefreshing}
      />
    </View>
  );
};

export const styles = StyleSheet.create({
  flatlistContainer: {
    backgroundColor: "black",
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },
  errorText: {
    color: "tomato",
    fontSize: 16,
  },
  emptyText: {
    color: "gray",
    fontSize: 16,
  },
});

export default function InfiniteScrollApp() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <InfiniteScrollDemo />
      </SafeAreaProvider>
    </Provider>
  );
}
