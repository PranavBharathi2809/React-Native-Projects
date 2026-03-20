import { create } from "zustand";

type UIStore = {
  searchQuery: string;
  expandedUserId: number | null;

  setSearchQuery: (query: string) => void;
  setExpandedUserId: (userId: number | null) => void;
};

export const useUIStore = create<UIStore>((set)=>({
    searchQuery:"",
    expandedUserId:null,
    setSearchQuery:(q)=> {
        set({searchQuery:q})
    },
    setExpandedUserId:(id)=>{
        set({expandedUserId:id})
    }

}))