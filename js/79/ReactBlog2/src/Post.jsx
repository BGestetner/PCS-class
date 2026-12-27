import { useState } from "react";
import Comment from './Comment'
import './App.css'

export default function Post({ content }) {
    const [comments, setComments] = useState();
    const [showingComments, setShowingComments] = useState(false);

    async function handleOnViewComments() {
        try {
            const data = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${content.id}`);
            if (!data.ok) {
                throw new Error(`${data.status} - ${data.statusText}`);
            }
            const jsonData = await data.json();
            console.log(jsonData);
            setComments(jsonData);
            setShowingComments(true);
            

        } catch (e) {
            console.log('oops', e)
        }
    }

    return (
        <>
            <hr />
            <h3>{content.title}</h3>
            <div>{content.body}</div>
            {!showingComments ?
                <button onClick={handleOnViewComments}>View Comments</button>
                : <div><button onClick={() => setShowingComments(false)}>Hide Comments</button>
                    {comments?.map(c => <Comment content={c} className="comment" key={c.id} />)}
                </div>
            }
           

                  
        
                
            
            
            
        </>
    )
}