import { createSlice } from "@reduxjs/toolkit"
import { type Post } from "./types"
import { fetchPosts } from "./postThunks"

const initialState: Post = {
  id: 0,
  caption: "",
  content: "",
  user_id: "",
  created_at: ""
}

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    
  },
})

export default postsSlice.reducer