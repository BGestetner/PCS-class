
import './App.css'
import Posts from './Posts.jsx';
import Header from './Header.jsx'
import { useState, useEffect } from 'react';
import User from './User.jsx';
import { BrowserRouter, Routes, Route } from 'react-router';
import { useNavigate } from 'react-router';

function App() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState();
  
  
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
 
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={
            <div>
              <Header/>
              {users?.map(u => <User user={u} className='user' onFollow={() => setCurrentUser(u.id)}  key={u.id}  />)}
              </div>}>
          </Route>
          <Route path='/:id' element={<Posts/> } />

          
        </Routes>
      </BrowserRouter>
      
  
        
      
       
      
      
      
    </>
  )
}

export default App
