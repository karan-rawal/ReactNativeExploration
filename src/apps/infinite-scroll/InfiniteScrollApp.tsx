import {
  View,
  FlatList,
  ListRenderItem,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from "react-native";
import { Photo, useFetchPhotosListInfiniteQuery } from "./api/photosApi";
import { Provider } from "react-redux";
import { store } from "./store";
import { useCallback, useMemo } from "react";
import { PhotoListItem } from "./components/PhotoListItem";
import { FooterComponent } from "./components/FooterComponent";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const InfiniteScrollDemo = () => {
  const { bottom } = useSafeAreaInsets();
  const { hasNextPage, fetchNextPage, isFetching, data } =
    useFetchPhotosListInfiniteQuery(undefined);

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

  const footerComponentStyle: StyleProp<ViewStyle> = useMemo(() => {
    return {
      display: isFetching ? "flex" : "none",
    };
  }, [isFetching]);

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
        ListFooterComponent={FooterComponent}
        ListFooterComponentStyle={footerComponentStyle}
      />
    </View>
  );
};

export const styles = StyleSheet.create({
  flatlistContainer: {
    backgroundColor: "black",
    flex: 1,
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
