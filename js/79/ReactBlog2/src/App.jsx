
import './App.css'
import Header from './Header.jsx'
import { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState();
  
  useEffect(() => {
    console.log('before', users);
      (async () => {
        try {
          const response = await fetch('https://jsonplaceholder.typicode.com/users');
          if (!response.ok) {
            throw new Error(`${response.status} - ${response.statusText}`);
          }
          const userList = await response.json();
          console.log(userList);
          setUsers(userList);
          
        }
        catch (e) {
          console.error('ooops', e);
        }
        console.log('after', users);
        
      })();
    }, []);
  

  return (
    <>
      <Header />
      <div>
        {users.map(u => <div id="user-div" key={u.id }><h2>{u.userName}</h2></div>)}
      </div>
      
    </>
  )
}

export default App
