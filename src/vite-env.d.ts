interface ImportDotEnv {
    readonly VITE_SUPABASE_URL : string
    readonly VITE_SUPABASE_ANON_KEY : string
}

interface ImportEnv {
    readonly env: ImportDotEnv
}