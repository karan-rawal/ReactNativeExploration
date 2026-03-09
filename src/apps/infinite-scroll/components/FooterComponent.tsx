import React, { memo } from "react";
import { ActivityIndicator, StyleSheet } from "react-native";

export const FooterComponent: React.FC = memo(() => {
  return <ActivityIndicator style={styles.footer} />;
});

const styles = StyleSheet.create({
  footer: {
    marginVertical: 30,
  },
});

FooterComponent.displayName = "FooterComponent";
