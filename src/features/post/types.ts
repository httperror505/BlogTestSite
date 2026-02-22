export interface Post {
    id: number
    caption: string
    content: string
    user_id: string
    created_at: string
}

export interface PostsState {
    posts: Post [],
    loading: boolean
    error: string | null; 
}