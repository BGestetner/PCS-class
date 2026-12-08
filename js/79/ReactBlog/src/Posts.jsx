
import Header from "./Header";
import Post from "./Post";

export default function Posts( ) {
    return (
        <>
            <Header className="header"></Header>
            <h1>posts</h1>
            <Post className="post-div" />
            <Post className="post-div" />
        </>
    )
}