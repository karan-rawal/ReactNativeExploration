import { startTransition, useEffect, useOptimistic, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { fetchPosts, Post, togglePostLike } from "./posts.service";
import { useTheme } from "@react-navigation/native";

const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);

  const [isLikedOptimistic, toggleOptimisticLike] = useOptimistic(
    isLiked,
    (currentState) => !currentState,
  );

  const theme = useTheme();
  const onLikeToggle = async () => {
    startTransition(async () => {
      const previous = isLikedOptimistic;
      toggleOptimisticLike(undefined);
      try {
        const result = await togglePostLike(post.id);
        setIsLiked(result);
      } catch {
        setIsLiked(previous);
      }
    });
  };

  return (
    <View
      style={{
        backgroundColor: theme.colors.card,
        padding: 20,
        margin: 10,
        borderRadius: 20,
      }}
    >
      <Text style={{ color: theme.colors.text }}>{post.title}</Text>
      <TouchableOpacity
        style={{
          backgroundColor: theme.colors.primary,
          padding: 5,
          width: 80,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 5,
          marginVertical: 20,
        }}
        onPress={onLikeToggle}
      >
        <Text style={{ color: theme.colors.text }}>
          {isLikedOptimistic ? "Unlike" : "Like"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const OptimisticUpdateApp = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const helper = async () => {
      const postsResponse = await fetchPosts();
      setPosts(postsResponse);
    };
    helper();
  }, []);

  return (
    <ScrollView>
      {posts.map((item) => {
        return <PostCard key={item.id} post={item} />;
      })}
    </ScrollView>
  );
};
