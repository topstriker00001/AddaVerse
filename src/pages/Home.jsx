import mypic from "../assets/DSC01430.jpg";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: "Kartik",
      caption: "Welcome to AddaVerse 🚀",
      image:
        mypic,
      likes: 873,
    },
  ]);

  const [newPost, setNewPost] = useState("");

  function addPost() {
    if (newPost.trim() === "") return;

    const post = {
      id: Date.now(),
      user: "You",
      caption: newPost,
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
      likes: 0,
    };

    setPosts([post, ...posts]);
    setNewPost("");
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "250px 1fr",
        gap: "20px",
        padding: "20px",
      }}
    >
      <Sidebar />

      <div>
        <CreatePost
          newPost={newPost}
          setNewPost={setNewPost}
          addPost={addPost}
        />

        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}