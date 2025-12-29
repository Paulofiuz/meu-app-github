export interface User {
    id: number;
    login: string;
    avatar_url: string;
    html_url: string;
    name: string | null;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    location: string | null;
  }
  
  export interface ApiError {
    message: string;
  }