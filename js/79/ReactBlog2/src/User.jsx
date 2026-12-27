export default function User({user, onFollow}) {
    return (
        

            <div id="user-div"><hr/><h2>{user.username}</h2><h3>{user.website}</h3><h4>{user.company['name']}<p>{user.company['catchPhrase']}</p><p>{user.company['bs']}</p></h4><button onClick={onFollow
            }>follow</button>
            </div>
        
    )
}