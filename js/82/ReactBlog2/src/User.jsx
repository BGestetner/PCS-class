import {useNavigate} from 'react-router'

export default function User({ user, onFollow }) {
    const navigate = useNavigate();
    return (
        

        <div id="user-div"><hr /><h2>{user.username}</h2><h3>{user.website}</h3><h4>{user.company['name']}<p>{user.company['catchPhrase']}</p><p>{user.company['bs']}</p></h4>
            <button onClick={() => { onFollow();navigate(`/${user.id}`) }
            }>follow</button>
            
            </div>
        
    )
}