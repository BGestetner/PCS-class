export default function Comment({content}) {
    return (
        <>
            <div className="comment">
                <h4>{content.name}</h4>
                <h5>{content.body}</h5>
                <p>{content.email}</p>
            </div>
            
        </>
    )
}