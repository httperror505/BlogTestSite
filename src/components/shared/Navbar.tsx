import { signOut } from "@/features/auth/authThunks";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";

export default function Navbar () {
    const navigate = useNavigate();

    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);
    const loading = useAppSelector((state) => state.auth.loading);

    const handleSignOut = async () => {
        await dispatch(signOut());
    };

    return (
        <div className="flex align-middle justify-between w-full sticky top-0 shadow-xl px-10 py-5 bg-gray-950">
            <Link to="/" className="text-xl font-extrabold">
                <h4>Blogs</h4>
            </Link>
            {user ? (
                <div className="inline-flex gap-3">
                    <p>{user.email}</p>
                    <Button variant="outline" disabled={loading} onClick={handleSignOut}>
                        {loading ? "Signing out..." : "Sign Out"}
                    </Button>
                </div>
            ) : (
                 <div className="inline-flex gap-3">
                    <Button variant="outline" onClick={() => navigate("/signin")}>
                        Login
                    </Button>
                    <Button variant="outline" onClick={() => navigate("/signup")}>
                        Sign Up
                    </Button>
                </div>
            )}
        </div>
    )
}