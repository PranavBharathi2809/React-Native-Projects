import axios from "axios"
import { User } from "../types/user";
import { Post } from "../types/post";


const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getUsers = async (): Promise<User[]> =>
     {const res =  await api.get("/users") 
        return res.data;
      }

export const getPostsForUser = async (userId: number): Promise<Post[]> => {
      const response = await api.get(`/posts?userId=${userId}`);
      return response.data;
     }

