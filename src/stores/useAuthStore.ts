import { create } from "zustand/react";
import { deleteSecure, getSecure, savesecure } from "../services/secureStorage";
type AuthStore = {
  token: string | null;
  isLoading: boolean;

  initialize: () => Promise<void>;  // load token from SecureStore on app start
  setToken: (token: string) => void;
  clearToken: ()=> void;
};

export const useAuthStore= create<AuthStore>(
    (set,get) =>({
        token:null,
        isLoading:false,
        
        initialize: async()=>{
          let  token= await getSecure('auth_token');
          if(!token)
          {
            token = "mock-jwt-abc123";
          await  savesecure("auth_token",token);
          }
          set({token});
        },
        setToken: (token)=>{set({token})},
        clearToken: async()=> {
           set({token:null})
           await deleteSecure('auth_token')

        },


    })
)