
// const users = await fetchData(`https://jsonplaceholder.typicode.com/users`);
// console.log(users);
// users.forEach(async(u) => {
//     console.log(u['id']);
//     const posts = await fetchData(`https://jsonplaceholder.typicode.com/posts?userId=${u['id']}`);
//     posts.forEach(async (p) => {
//         console.log(p['id']);
//         const postDiv = document.createElement('div');
//         postDiv.innerHTML = `<h2>${u['username']}</h2><h3>${p['title']}</h3><h4>${p['body']}</h4>`;
//         const comments = await fetchData(`https://jsonplaceholder.typicode.com/comments?postId=${p['id']}`);
//         comments.forEach((c) => {
//             console.log(c);
//             const commentDiv = document.createElement('div');
//             commentDiv.innerHTML = `<h3>${c['name']}</h3><h4>${c['body']}</h4>`;
//             postDiv.appendChild(commentDiv);
//         });
//         document.body.appendChild(postDiv);
//     });
    
// });

const userDivs = [];
let postDivs = [];


const userNameHeader = document.createElement('h1');
userNameHeader.className = 'username-header';
userNameHeader.style.display = 'none';
document.body.appendChild(userNameHeader);


const backButton = document.createElement('button');
backButton.innerText = '<- Back';
backButton.addEventListener('click', handleBackButton);
backButton.style.display = 'none';
document.body.appendChild(backButton);


const users = await fetchData(`https://jsonplaceholder.typicode.com/users`);
users.forEach(async (u) => {
    const userDiv = document.createElement('div');
    userDiv.innerHTML = `<h2>${u['username']}</h2><h3>${u['website']}</h3><h4>${u['company']}</h4>`;
    userDiv.className='user-div';
    document.body.appendChild(userDiv);


    const showPostsLink = document.createElement('button');
    showPostsLink.innerText = 'show posts';
    showPostsLink.addEventListener('click', () => handleShowPosts(u['id'], u['username']));
    userDivs.push(userDiv);
    userDiv.appendChild(showPostsLink);
   
});

async function handleShowPosts(userID,userName) {
    console.log('showing posts', userID, userName);
    userDivs.forEach((d) => d.style.display = 'none');
    const posts = await fetchData(`https://jsonplaceholder.typicode.com/posts?userId=${userID}`);

    backButton.style.display = 'block';
    userNameHeader.innerText = userName;
    userNameHeader.style.display = 'inline';
    

    posts.forEach(p => {
        const postDiv = document.createElement('div');
        postDiv.innerHTML = `<h3>${p['title']}</h3><h4>${p['body']}</h4>`;
        postDiv.className = 'post-div';
        postDivs.push(postDiv);
        document.body.appendChild(postDiv);

        const showCommentsButton = document.createElement('button');
        showCommentsButton.innerText = 'View Comments';
        showCommentsButton.addEventListener('click', () => handleShowCommentsButton(p['id'], postDiv,showCommentsButton));
        postDiv.appendChild(showCommentsButton);
    }); 
   
};

function handleBackButton() {
    postDivs.forEach(p => p.style.display = 'none');
    postDivs = [];
    userNameHeader.style.display = 'none';
    userDivs.forEach(u => u.style.display = 'block');
    backButton.style.display = 'none';
    
    
};

async function handleShowCommentsButton(postId, postDiv, showCommentsButton) {
    
    if (showCommentsButton.innerText === 'View Comments') {
        showCommentsButton.commentDivs = [];
        const comments = await fetchData(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        comments.forEach((c) => {
            console.log(c);
            const commentDiv = document.createElement('div');
            commentDiv.innerHTML = `<h3>${c['name']}</h3><h4>${c['body']}</h4>`;
            commentDiv.className = 'comment-div';
            showCommentsButton.commentDivs.push(commentDiv);
            postDiv.appendChild(commentDiv);
        });
        showCommentsButton.innerText = 'Hide Comments';
       
    }
    else if (showCommentsButton.innerText === 'Hide Comments') {
        showCommentsButton.commentDivs.forEach(c => c.style.display = 'none');
        showCommentsButton.commentDivs = [];
        showCommentsButton.innerText = 'View Comments';
       
    }
    else {
        console.log('oops');
    }
    
           

};




async function fetchData(url) {
    try {
        const data = await fetch(url);
        if (!data.ok) {
            throw new Error(`${data.status} - ${data.statusText}`);
        }
        const jsonData = await data.json();
        return jsonData;
    } catch (e) {
        console.log('oops', e)
    }

}
