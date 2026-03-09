import { useTheme } from "@react-navigation/native";
import React from "react";
import { Image, Text, View } from "react-native";
import { Photo } from "../api/photosApi";

export const PhotoListItem: React.FC<{ photo: Photo }> = React.memo(
  ({ photo }) => {
    const theme = useTheme();
    return (
      <View
        style={{
          backgroundColor: theme.colors.card,
          margin: 10,
          padding: 10,
          borderRadius: 20,
        }}
      >
        <View style={{ flex: 1, flexDirection: "row" }}>
          <Image
            style={{ flex: 0.3, aspectRatio: 1, borderRadius: 20 }}
            source={{ uri: photo.download_url }}
          ></Image>
          <View
            style={{
              flex: 0.7,
              marginLeft: 20,
              gap: 5,
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                color: "gray",
                fontWeight: "bold",
                fontSize: 30,
              }}
            >
              #{photo.id}
            </Text>
            <Text style={{ color: theme.colors.text }}>{photo.author} -</Text>
          </View>
        </View>
      </View>
    );
  },
);

PhotoListItem.displayName = "PhotoListItem";
