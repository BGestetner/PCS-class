import { Link } from "react-router";

export default function Header() {
    return (
        <>
            <h1> PCS Blog</h1>
            <Link to="/">Home</Link> | 
             <Link to="/Posts">Posts</Link>
        </>
    )
}