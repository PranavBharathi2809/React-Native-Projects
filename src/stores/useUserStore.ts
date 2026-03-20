import { User } from "../types/user";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getUsers } from "../services/api";
type UserStore = {
  users: User[];
  favorites: number[];         // persisted via AsyncStorage
  pinnedUserId: number | null; // persisted via SecureStore (see Req 4)
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastFetched: number | null;

  fetchUsers: () => Promise<void>;
  toggleFavorite: (userId: number) => void;
  setPinnedUser: (userId: number | null) => void;
  clearUsers: () => void;
};



export const useUserStore = create<UserStore>()(
persist(
   (set,get)=>({
    users:[],
    favorites: [],
    pinnedUserId: null,
    status:"idle",
    error:null,
    lastFetched:null,

    fetchUsers: async ()=>{
      set({status:"loading"});
      try{
             const users =await getUsers();

             set({
                users,
                status:"succeeded",
                lastFetched: Date.now(),

             })
      }
      catch(err){
       set({status:"failed", error:"Failed to fetch users"});
      }
    },
    toggleFavorite: (id) => {
        const favorites = get().favorites;
        if(favorites.includes(id))
            {
            set({ favorites:favorites.filter((f)=> f!== id) })
            }
        else{
            set({favorites:[...favorites,id]})
        }
    },

   setPinnedUser: (id) => set({pinnedUserId:id}),

    clearUsers: () => {
      set({users: [], favorites: []})
      }

   }),
   {
    name:"user-storage",
    storage: createJSONStorage(() => AsyncStorage),
    partialize: (state) => ({ users: state.users, favorites: state.favorites, lastFetched:state.lastFetched })
   }
   

)
)




