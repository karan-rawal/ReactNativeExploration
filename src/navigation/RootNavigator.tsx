import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import InfiniteScrollScreen from "../screens/InfiniteScrollScreen";
import { StaticParamList } from "@react-navigation/native";
import DebounceSearchScreen from "../screens/DebounceSearchScreen";
import OptimisticUpdateScreen from "../screens/OptimisticUpdateScreen";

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
    DebounceSearchScreen: {
      screen: DebounceSearchScreen,
      options: {
        title: "Debounce Search",
      },
    },
    OptimisticUpdateScreen: {
      screen: OptimisticUpdateScreen,
      options: {
        title: "Optimistic Update",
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
