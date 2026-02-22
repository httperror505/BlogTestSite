import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type AuthState } from './types';
import { signIn, signUp, signOut, initializeAuth } from './authThunks';
import type { Session } from '@supabase/supabase-js';

const initialState: AuthState = {
    user: null,
    session: null,
    loading: false,
    initialized: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setSession(state, action: PayloadAction<Session | null>) {
            state.session = action.payload;
            state.user = action.payload ? action.payload.user : null;
            state.initialized = true;
        },
        clearError(state) {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
        // Initialize
        .addCase(initializeAuth.fulfilled, (state, action) => {
            state.session = action.payload;
            state.user = action.payload?.user ?? null;
            state.initialized = true;
        })

        // Sign In
        .addCase(signIn.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(signIn.fulfilled, (state, action) => {
            state.loading = false;
            state.session = action.payload;
            state.user = action.payload.user;
        })
        .addCase(signIn.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload ?? "Sign in failed";
        })

        // Sign Up
        .addCase(signUp.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(signUp.fulfilled, (state, action) => {
            state.loading = false;
            state.session = action.payload;
            state.user = action.payload?.user ?? null;
        })
        .addCase(signUp.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload ?? "Sign up failed";
        })

        // Sign Out
        .addCase(signOut.fulfilled, (state) => {
            state.session = null;
            state.user = null;
        });
    }
})

export const { setSession, clearError } = authSlice.actions;
export default authSlice.reducer;