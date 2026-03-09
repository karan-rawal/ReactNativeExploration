import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Provider } from "react-redux";
import { debounceSearchAppStore } from "./store";
import { useFetchUsersQuery, UsersEntity } from "./api/usersApi";
import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useTheme } from "@react-navigation/native";

const useDebouncedValue: <T>(value: T, delay: number) => T = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(timeout);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const UserCard: React.FC<{ user: UsersEntity }> = memo(({ user }) => {
  const theme = useTheme();

  return (
    <View
      style={{
        borderRadius: 20,
        backgroundColor: theme.colors.card,
        padding: 20,
        marginVertical: 10,
      }}
    >
      <Text style={{ color: theme.colors.text }}>
        {user.firstName} {user.lastName}
      </Text>
    </View>
  );
});

UserCard.displayName = "UserCard";

export const DebounceSearchAppDemo = () => {
  const theme = useTheme();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 500);
  const { data } = useFetchUsersQuery(
    {
      search: debouncedSearch,
    },
    {
      skip: !debouncedSearch,
    },
  );

  const searchInputStyle = useMemo(() => {
    return {
      ...styles.searchInput,
      color: theme.colors.text,
    };
  }, [theme.colors.text]);

  const renderItem: ListRenderItem<UsersEntity> = useCallback(({ item }) => {
    return <UserCard user={item} />;
  }, []);

  const onSearchTextChange = useCallback((text: string) => {
    setSearch(text);
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        style={searchInputStyle}
        placeholderTextColor={"gray"}
        placeholder="Search"
        onChangeText={onSearchTextChange}
      />
      <FlatList
        data={data?.users}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={{ color: theme.colors.text, padding: 20 }}>
            No results
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  searchInput: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginBottom: 10,
  },
});

export const DebounceSearchApp = () => {
  return (
    <Provider store={debounceSearchAppStore}>
      <DebounceSearchAppDemo />
    </Provider>
  );
};

export default DebounceSearchApp;
