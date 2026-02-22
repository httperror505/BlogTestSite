import { Button } from "../ui/button";

export default function Navbar (auth: boolean) {

    return (
        <div className="flex align-middle justify-between w-full sticky top-0 shadow-xl px-10 py-5 bg-gray-950">
            <h4>Blogs</h4>
            {auth == true ? (
                <>
                </>
            ) : (
                <div className="inline-flex gap-3">
                    <Button variant={"outline"}>Login</Button>
                    <Button variant={"outline"}>Sign Up</Button>
                </div>
            )}
        </div>
    )
}