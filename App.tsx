import React, { useEffect, useMemo,} from "react";
import {
  KeyboardAvoidingView,
  FlatList,
  Platform,
  StyleSheet,
  View,
  Text,
  useWindowDimensions
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "./src/components/Header";
import SearchBar from "./src/components/SearchBar";
import UserCard from "./src/components/UserCard";

import { useUserStore } from "./src/stores/useUserStore";
import { useUIStore } from "./src/stores/useUIStore";
import { useAuthStore } from "./src/stores/useAuthStore";

import { getSecure } from "./src/services/secureStorage";

//import { shallow} from "zustand/shallow";

import { useTheme } from "./src/hooks/useTheme";
import { ThemeColors } from "./src/services/theme";
export default function App() {
const { width, height } = useWindowDimensions();
 const fetchUsers = useUserStore((s)=> s.fetchUsers);
const lastFetched = useUserStore((s)=> s.lastFetched);
const shouldFetch = useMemo(()=>
  !lastFetched || Date.now() - lastFetched > 1000 * 60 * 5,[lastFetched]); 

const users = useUserStore((s)=> s.users);
const favorites = useUserStore((s)=> s.favorites);
const pinnedUserId = useUserStore((s)=> s.pinnedUserId);
const setPinnedUser = useUserStore((s)=> s.setPinnedUser);

const searchQuery = useUIStore((s)=>s.searchQuery);

 const initializeAuth = useAuthStore((s)=>s.initialize);

 
 const colors = useTheme();
 const styles = useMemo(() => getStyles(colors), [colors]);
 useEffect(() => {

    const init = async () => {

      await initializeAuth();

      const pinned = await getSecure("pinned_user_id");

      if (pinned) {
        setPinnedUser(Number(pinned));
      }
      
      if(shouldFetch)
      {
        await fetchUsers();
      }
      // if(users.length ===0)
      // {
      //   await fetchUsers();
      // }
    };

    init();

  }, [initializeAuth, setPinnedUser,fetchUsers, shouldFetch]);

    const favoriteSet = useMemo(() => new Set(favorites), [favorites]);
   
     const filteredUsers = useMemo(() => {

    const query = searchQuery.toLowerCase();

    return [...users]
      .sort((a, b) => {

        if (a.id === pinnedUserId) return -1;
        if (b.id === pinnedUserId) return 1;

        const aFav = favoriteSet.has(a.id);
        const bFav = favoriteSet.has(b.id);

        if (aFav && !bFav) return -1;
        if (!aFav && bFav) return 1;

        return 0;
      })
      .filter((u) =>
        u.name.toLowerCase().includes(query)
      );

  }, [users, pinnedUserId, favoriteSet, searchQuery]);

return (
    <SafeAreaView style={styles.container}>
     <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
      <Header/>
      <SearchBar/>
        <FlatList
          contentContainerStyle={styles.list}
          data={filteredUsers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <UserCard userId={item.id} />
          )}
          initialNumToRender={10}
          windowSize={10}
          removeClippedSubviews
          
          
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Platform: {Platform.OS} | {Math.round(width)}x
            {Math.round(height)}
          </Text>
        </View>

        
        
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}



const getStyles =(colors:ThemeColors) =>
StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16,paddingTop: 8, backgroundColor: colors.background , },
   keyboard: {
      flex: 1,
    },
     list: {
      paddingBottom: 10,
    },
   footer: {
    alignItems: "center",
    paddingVertical: 8,
    backgroundColor: colors.card 
  },
  footerText: {
      color: colors.text,
       fontSize: 12, 
    },
  

  
})