import {useEffect, useState} from 'react'
import PostsList from "./components/PostsList.jsx";
import AddPostForm from "./components/AddPostForm.jsx";
import {getPosts} from "./services/posts.js";
import './App.css'

function App() {
  const [posts, setPosts] = useState([])

  const loadPosts = async () => {
    const data = await getPosts();
    setPosts(data);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div id="wrapper">
      <h1 className="text-center">Гостевая книга</h1>

      <PostsList posts={posts} />

      <AddPostForm onPosted={loadPosts} />
    </div>
  );

}

export default App
