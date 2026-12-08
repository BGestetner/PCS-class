import { Outlet } from "react-router"
import { Link } from "react-router"

export default function Post() {
    return (
        <>
            <h1>post #1</h1>
            <Link to="/posts/comments">View Comments</Link>
            <Outlet/>
        </>
    )
}