
import './App.css'
import Post from './Post.jsx';
import Header from './Header.jsx'
import { useState, useEffect } from 'react';
import User from './User.jsx';


function App() {
  const [users, setUsers] = useState([]);
  const [showingPosts, setShowingPosts] = useState(false);
  const [posts, setPosts] = useState([]);
  
  

 async function fetchData(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`${response.status} - ${response.statusText}`);
      }
      const result = await response.json();
      console.log(result);
      return result;

    }
    catch (e) {
      console.error('ooops', e);
    }
  }

  useEffect(() => {
    (async () => {
          const userList =await fetchData('https://jsonplaceholder.typicode.com/users');
          console.log(userList);
          setUsers(userList);
      })();
  }, []);

  async function HandleOnFollow(userID) {
    const postList = await fetchData(`https://jsonplaceholder.typicode.com/posts?userId=${userID}`);
    setShowingPosts('true');
    setPosts(postList);
   
    
  }
 
  

  return (
    <>
      <Header />
      {!showingPosts ?
        <div>
          {users?.map(u => <User user={u} className='user' onFollow={() => HandleOnFollow(u.id, u.username)} key={u.id}  />)}
        </div>
        :
       
        <div> {posts?.map(p => <Post content={p} className='post' key={p.id} />)}</div>
        
      
        }
      
      
      
      
    </>
  )
}

export default App
