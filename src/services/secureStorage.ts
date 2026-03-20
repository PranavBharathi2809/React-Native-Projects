import * as SecureStore from "expo-secure-store"

export const savesecure= async (key:string, value:string)=>{
    await SecureStore.setItemAsync(key,value);
}

export const getSecure = async(key:string)=>{
   return  await SecureStore.getItemAsync(key);
}

export const deleteSecure = async(key:string)=>{
    await SecureStore.deleteItemAsync(key)
}