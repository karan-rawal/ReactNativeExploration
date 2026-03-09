import React, { memo } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

interface FooterProps {
  isFetching: boolean;
  isError: boolean;
}

export const FooterComponent: React.FC<FooterProps> = memo(
  ({ isFetching, isError }) => {
    if (isError) {
      return (
        <View style={styles.footer}>
          <Text style={{ color: "tomato", textAlign: "center" }}>
            An error occurred. Please try again.
          </Text>
        </View>
      );
    }

    if (isFetching) {
      return <ActivityIndicator style={styles.footer} />;
    }

    return null;
  },
);

const styles = StyleSheet.create({
  footer: {
    marginVertical: 30,
  },
});

FooterComponent.displayName = "FooterComponent";
