import {
  View,
  Text,
  FlatList,
  ListRenderItem,
  TouchableOpacity,
} from "react-native";
import { RootNavigatorParams } from "../navigation/RootNavigator";
import { memo, useCallback } from "react";
import { useNavigation, useTheme } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

interface MenuItem {
  id: string;
  title: string;
  screen?: keyof RootNavigatorParams;
}

const menu: MenuItem[] = [
  {
    id: "infinite-scroll",
    title: "Infinite Scroll",
    screen: "InfiniteScrollScreen",
  },
  {
    id: "debounce-search",
    title: "Debounce Search",
    screen: "DebounceSearchScreen",
  },
  {
    id: "optimistic-update",
    title: "Optimistic Update",
    screen: "OptimisticUpdateScreen",
  },
];

export const MenuListItem: React.FC<{ menu: MenuItem }> = memo(({ menu }) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootNavigatorParams>>();
  const theme = useTheme();

  const onPress = useCallback(() => {
    if (menu.screen) {
      navigation.push(menu.screen);
    }
  }, [navigation]);

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        margin: 10,
        padding: 20,
        borderRadius: 10,
        backgroundColor: theme.colors.card,
      }}
    >
      <Text style={{ color: theme.colors.text }}>{menu.title}</Text>
    </TouchableOpacity>
  );
});

MenuListItem.displayName = "MenuListItem";

export default function HomeScreen() {
  const renderItem: ListRenderItem<MenuItem> = useCallback(({ item }) => {
    return <MenuListItem menu={item} />;
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "black" }}>
      <FlatList data={menu} renderItem={renderItem} />
    </View>
  );
}
