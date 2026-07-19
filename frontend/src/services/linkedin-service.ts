import { apiClient } from "@/services/api-client";
import type { Post, User } from "@/types";

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

type PageResponse<T> = {
  content: T[];
  totalElements: number;
};

export const linkedinService = {
  async login(payload: { email: string; password: string }) {
    const { data } = await apiClient.post<ApiResponse<unknown>>("/auth/login", payload);
    return data.data;
  },
  async register(payload: { email: string; password: string; name: string; location?: string }) {
    const { data } = await apiClient.post<ApiResponse<unknown>>("/auth/register", payload);
    return data.data;
  },
  async currentUser() {
    const { data } = await apiClient.get<ApiResponse<User>>("/users/me");
    return data.data;
  },
  async feed() {
    const { data } = await apiClient.get<ApiResponse<PageResponse<Post>>>("/posts/feed?size=20");
    return data.data.content;
  },
  async createPost(payload: { content: string; imageUrl?: string; videoUrl?: string }) {
    const { data } = await apiClient.post<ApiResponse<Post>>("/posts", payload);
    return data.data;
  },
};
