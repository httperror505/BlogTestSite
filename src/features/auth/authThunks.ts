import { createAsyncThunk } from '@reduxjs/toolkit';
import supabase from '../../db/supabase';
import type { AuthError, Session } from '@supabase/supabase-js';
import type { SignInPayload, SignUpPayload } from './types';

export const signIn = createAsyncThunk<Session, SignInPayload, { rejectValue: string }> (
    'auth/signIn',
    async (credentials, { rejectWithValue }) => {
        const { data, error } = await supabase.auth.signInWithPassword(credentials);
        
        if (error) {
            return rejectWithValue(error.message);
        }
        
        if (!data.session) {
            return rejectWithValue('No session returned');
        }
        return data.session;
    }
);

export const signUp = createAsyncThunk<Session | null, SignUpPayload, { rejectValue: string }> (
    'auth/signUp',
    async (credentials, { rejectWithValue }) => {
        const { data, error } = await supabase.auth.signUp(credentials);
        
        if (error) {
            return rejectWithValue(error.message);
        }

        return data.session
    }
);

export const signOut = createAsyncThunk<void, void, { rejectValue: string }> (
    "auth/signOut",
    async (_, { rejectWithValue }) => {
        const { error } = await supabase.auth.signOut();

        if (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const initializeAuth = createAsyncThunk<Session | null, void, { rejectValue: string }> (
    "auth/initializeAuth",
    async (_, { rejectWithValue }) => {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
            return rejectWithValue(error.message);
        }
        return data.session;
    }
);