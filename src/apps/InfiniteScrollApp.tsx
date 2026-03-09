import { useTheme } from "@react-navigation/native";
import { View, Text } from "react-native";

export default function InfiniteScrollApp() {
  const theme = useTheme();

  return (
    <View style={{ backgroundColor: "black", flex: 1 }}>
      <Text style={{ color: theme.colors.text }}>InfiniteScrollApp</Text>
    </View>
  );
}
