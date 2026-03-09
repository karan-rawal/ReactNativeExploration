export interface Post {
  id: string;
  title: string;
  description: string;
  isLiked: boolean;
}

export let postsDb: Post[] = [
  {
    id: "1",
    title: "Getting Started with React Native",
    description: "Learn the basics of building mobile apps with React Native.",
    isLiked: false,
  },
  {
    id: "2",
    title: "Optimistic Updates Explained",
    description:
      "A deep dive into providing a snappy UI using optimistic updates.",
    isLiked: true,
  },
  {
    id: "3",
    title: "Why TypeScript is Awesome",
    description:
      "Adding type safety to your JavaScript projects saves time and prevents bugs.",
    isLiked: false,
  },
  {
    id: "4",
    title: "Mastering Redux Toolkit (RTK)",
    description: "Simplify your state management and RTK Query setups.",
    isLiked: true,
  },
  {
    id: "5",
    title: "Designing Beautiful UIs",
    description:
      "Tips and tricks for making your mobile interfaces look stunning.",
    isLiked: false,
  },
];

export const fetchPosts = async () => {
  return new Promise<Post[]>((res) => {
    setTimeout(() => {
      res(postsDb);
    }, 1000);
  });
};

export const togglePostLike = async (id: string) => {
  return new Promise<boolean>((res) => {
    setTimeout(() => {
      const post = postsDb.find((p) => p.id === id);
      if (id === "1" || id === "2") {
        const newLike = !post?.isLiked;
        postsDb = postsDb.map((post) => {
          if (post.id === id) {
            return {
              ...post,
              isLiked: newLike,
            };
          }
          return post;
        });
        res(newLike);
      } else {
        res(post!.isLiked);
      }
    }, 1000);
  });
};
