import React, { useMemo } from "react";
import { useUserStore } from "../stores/useUserStore"
import { useAuthStore } from "../stores/useAuthStore";
import { useThemeStore } from "../stores/useThemeStore";
import { View,Text, TouchableOpacity,StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { ThemeColors,ThemeType } from "../services/theme";

const Header = () =>{
  const users = useUserStore((s)=>s.users);
  const favorites = useUserStore((s)=>s.favorites);

  const token = useAuthStore((s)=>s.token);
  console.log("token:", token);
  const theme =useThemeStore((s)=>s.theme);
  const toggleTheme = useThemeStore((s)=>s.toggleTheme)
  const colors = useTheme();
 const styles = useMemo(
  () => getStyles(colors, theme),
  [colors, theme]
);
   return (
   <View style={styles.container}>

      
      <View style={styles.row}>
        <Text style={styles.title}>👥 User Directory</Text>

        {token && (
          <Text style={styles.lock}>🔒</Text>
        )}
      </View>

      
      <Text style={styles.subtitle}>
        {users.length} users · {favorites.length} favorites
      </Text>

      
      <TouchableOpacity
        style={styles.button}
        onPress={toggleTheme}
      >
        <Text style={styles.buttonText }>
          {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </Text>
      </TouchableOpacity>

    </View>
  );
};

export default Header;

const getStyles = (colors:ThemeColors, theme:ThemeType)=> StyleSheet.create({
  container: {
    paddingVertical: 12,
    marginBottom: 10,
     backgroundColor: colors.background,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.text,
  },

  lock: {
    fontSize: 18
  },

  subtitle: {
    marginTop: 4,
    // color: "#666"
    color: colors.muted 
  },

  button: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    // backgroundColor: "#eee"
     backgroundColor: colors.card,
    
  },

  buttonText: {
    textAlign: "center",
    fontWeight: "600",
    color: colors.text,
  }
});
