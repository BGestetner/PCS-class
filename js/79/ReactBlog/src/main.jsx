import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router';
import Posts from './Posts.jsx';
import Comments from './Comments.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}/>
        <Route path="/posts" element={<Posts />}>
          <Route path="/posts/comments" element={<Comments />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

