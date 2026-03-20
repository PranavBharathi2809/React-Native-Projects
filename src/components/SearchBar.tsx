import React, { useState, useRef, useMemo } from "react";
import { useUIStore } from "../stores/useUIStore";
import { TextInput, View, StyleSheet} from "react-native";
import { useTheme } from "../hooks/useTheme";
import { ThemeColors } from "../services/theme";
const  SearchBar= ()=> {

  const searchQuery = useUIStore((s)=>s.searchQuery);
  const setSearchQuery = useUIStore((s)=>s.setSearchQuery)
  const colors =useTheme()
   const styles = useMemo(()=>getStyles(colors),[colors]); 
  const [value,setValue] = useState(searchQuery);

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
     
 
    const handleChange = (text:string)=>{
           setValue(text);
     if(timeoutRef.current)
        {
          clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(()=>{
          setSearchQuery(text);
        },300);
    }
  return (
  <View style={styles.container}>
    <TextInput
       style={styles.input}
        placeholder= "Search users..."
        placeholderTextColor= {colors.muted}
        value={value}
        onChangeText={handleChange}
    />

  </View>
  )
};
export default SearchBar;

const getStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
      backgroundColor: colors.background,
    },
  input: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginVertical: 10,
    backgroundColor: colors.input,
    color: colors.text,
    borderColor: colors.border,
    
  },
  
});
