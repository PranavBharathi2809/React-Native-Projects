import { usePostStore } from "../stores/usePostStore";
import { useUserStore } from "../stores/useUserStore"
import { useUIStore } from "../stores/useUIStore";
import React, { memo, useCallback,useMemo } from "react";
import { savesecure } from "../services/secureStorage";
import { View, Text, TouchableOpacity, Pressable, StyleSheet } from "react-native";

import { useTheme } from "../hooks/useTheme";
import { ThemeColors } from "../services/theme";

type Props ={
    userId: number;
};
 const UserCard = ({userId}:Props)=>{
  console.log("Rendering UserCard:", userId);
    const user = useUserStore((s) => 
        s.users.find((u) => u.id === userId));

    if (!user) return null;
    const favorites = useUserStore((s)=>s.favorites );
    const   pinnedUserId = useUserStore((s)=>s.pinnedUserId);
    const  toggleFavorite = useUserStore((s)=>s.toggleFavorite);
    const setPinnedUser = useUserStore((s)=>s.setPinnedUser)
    const posts =usePostStore((s)=>s.byUserId[userId])
    const fetchPosts = usePostStore((s) => s.fetchPosts);
    const expandedUserId= useUIStore((s)=>s.expandedUserId)
    const setExpandedUserId = useUIStore((s)=>s.setExpandedUserId);
    
      
       const colors = useTheme();
         const styles = useMemo(()=>getStyles(colors),[colors]);

    const isFavorite = favorites.includes(userId);
    const isPinned = pinnedUserId === userId;
    const isExpanded = expandedUserId === userId;
   
   
    const handleExpand = useCallback(() => {
    if (isExpanded) {
      setExpandedUserId(null);
    } else {
      setExpandedUserId(userId);
      fetchPosts(userId);
    }
  }, [isExpanded, userId, setExpandedUserId, fetchPosts]);


   const handleFavorite = useCallback(() => {
    toggleFavorite(userId);
  }, [userId,toggleFavorite]);
  const handlePin = useCallback(async () => {

    const newPinned = isPinned ? null : userId;

    setPinnedUser(newPinned);

    if (newPinned) {
      await savesecure("pinned_user_id", String(newPinned));
    } else {
      await savesecure("pinned_user_id", "");
    }

  }, [isPinned, userId, setPinnedUser]);

  return (
    <Pressable
      style={styles.card}
      onPress={handleExpand}
      onLongPress={handlePin}
    >
      <View style={styles.header}>

        <Text style={styles.name}>
          {isPinned && "📌 "} {user.name}
        </Text>

        <TouchableOpacity onPress={handleFavorite}>
          <Text style={styles.star}>
            {isFavorite ? "⭐" : "☆"}
          </Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.company}>{user.company.name}</Text>

      {isExpanded && (
        <View style={styles.posts}>
          <Text style={styles.postTitle}>Recent Posts</Text>

          {posts?.map((p) => (
           <Text key={p.id} style={styles.post}>
              • {p.title}
            </Text>
          ))}
        </View>
      )}

    </Pressable>
  );
};

export default memo(UserCard);

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  card: {
    padding: 16,
    marginVertical: 8,
    borderRadius: 12,
     backgroundColor: colors.card,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
     color: colors.text,
  },
 company: {
    
    marginTop: 4,
    color: colors.muted,
  },

  star: {
    fontSize: 20,
    color: colors.text,
  },

  posts: {
    marginTop: 10,
  },

  postTitle: {
    fontWeight: "600",
    marginBottom: 4,
     color: colors.text,
  },

  post: {
    fontSize: 13,
     color: colors.text,
  },
});

