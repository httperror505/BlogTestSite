import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AuthResponse, LoginPayload } from './types';

export const loginUser = createAsyncThunk<
    AuthResponse,
    LoginPayload,
    { rejectValue: string }
>(
    'auth/loginUser',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials),
            });

            if (!response.ok) {
                return rejectWithValue('Login failed');
            }

            return await response.json();
        } catch (error) {
            return rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
        }
    }
);

export const logoutUser = createAsyncThunk<void>(
    'auth/logoutUser',
    async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
    }
);