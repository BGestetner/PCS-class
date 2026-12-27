import { useState,useEffect } from "react";
import './App.css'
import Header from './Header'
import Post from "./Post";
import { useParams, Link } from 'react-router'

export default function Posts() {
    const [postList, setPostsList] = useState();
    const { id } = useParams();
    

    async function fetchData(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`${response.status} - ${response.statusText}`);
            }
            const result = await response.json();
            console.log('fetchData:',result);
            return result;

        }
        catch (e) {
            console.error('ooops', e);
        }
    }

    useEffect(() => {
        (async () => {
            console.log(id);
            const posts = await fetchData(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
            setPostsList(posts);
        
        })();
    }, []);
  

    return (
        <> 
            <Header />
            <Link to='/'>Home</Link>
            <div> {postList?.map(p => <Post content={p} className='post' key={p.id} />)}</div>
            
        </>
    )
}