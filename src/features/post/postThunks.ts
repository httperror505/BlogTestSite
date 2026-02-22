import { createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit";
import supabase from "../../db/supabase";
import type { Post } from "./types";

export const fetchPosts = createAsyncThunk<Post[]> (
    "post/fetchPosts",
    async (_, {rejectWithValue}) => {
        const { data, error } = await supabase
            .from("posts")
            .select("*")
            .order("created_at", {ascending: false})

        if (error) return rejectWithValue(error.message)
            return data as Post[]
    }
)