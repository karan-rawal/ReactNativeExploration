import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import InfiniteScrollScreen from "../screens/InfiniteScrollScreen";
import { StaticParamList } from "@react-navigation/native";

export const RootNavigator = createNativeStackNavigator({
  screens: {
    HomeScreen: {
      screen: HomeScreen,
      options: {
        title: "Menu",
      },
    },
    InfiniteScrollScreen: {
      screen: InfiniteScrollScreen,
      options: {
        title: "Infinite Scroll",
      },
    },
  },
  screenOptions: {
    contentStyle: {
      backgroundColor: "black",
    },
  },
});

export type RootNavigatorParams = StaticParamList<typeof RootNavigator>;
