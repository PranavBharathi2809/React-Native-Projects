import { Post } from "../types/post";
import { create } from "zustand";
import { getPostsForUser } from "../services/api";


type PostStore = {
  byUserId: Record<number, Post[]>;
  loadingForUser: number | null;
  error: string | null;

  fetchPosts: (userId: number) => Promise<void>;
  clearCache: () => void;
};

export const usePostStore= create<PostStore>(

(set,get)=>({
    byUserId:{},
    loadingForUser:null,
    error:null,

    fetchPosts: async (id) => {

        const cache = get().byUserId;
        if(cache[id]) 
        {
            return;
        }
        set({loadingForUser:id})

        try{
         const posts = await getPostsForUser(id);
         set((state)=>({
            byUserId:{
                ...state.byUserId,
                [id]:posts.slice(0,3),
            }
         }))
        }
        catch(err)
        {
            set({error:"Failed to fetch posts "})
        }
    },
     clearCache: () => {
    set({ byUserId: {} });
  }
    
})
)
