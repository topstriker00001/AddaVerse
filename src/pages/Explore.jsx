import mypic from "../assets/DSC01426.jpg";
import newpic from "../assets/DSC01428.jpg";
import hellopic  from "../assets/DSC01407.jpg";
import { useState } from "react";

export default function Explore() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: "Rohit",
      caption: "Grinding hard 💻",
      image:
        mypic,
      likes: 15,
      liked: false,
    },
    {
      id: 2,
      user: "Aman",
      caption: "Startup life 🚀",
      image:newpic,
      likes: 18,
      liked: false,
    },
    {
      id: 3,
      user: "Neha",
      caption: "Coffee + Coding ☕",
      image:hellopic,
      likes: 25,
      liked: false,
    },
  ]);

  function handleLike(id) {
    setPosts(
      posts.map((post) => {
        if (post.id === id) {
          return {
            ...post,
            likes: post.liked
              ? post.likes - 1
              : post.likes + 1,
            liked: !post.liked,
          };
        }

        return post;
      })
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "auto",
      }}
    >
      <h1
        style={{
          color: "white",
          marginBottom: "30px",
        }}
      >
        Trending Feed 🔥
      </h1>

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            background: "#1e293b",
            color: "white",
            borderRadius: "20px",
            overflow: "hidden",
            marginBottom: "30px",
          }}
        >
          <div style={{ padding: "20px" }}>
            <h2>{post.user}</h2>
            <p>{post.caption}</p>
          </div>

          <img
            src={post.image}
            alt="post"
            style={{
              width: "100%",
              height: "400px",
              objectFit: "contain",
            }}
          />

          <div style={{ padding: "20px" }}>
            <button
              onClick={() => handleLike(post.id)}
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "10px",
                background: post.liked
                  ? "#dc2626"
                  : "#2563eb",
                color: "white",
                cursor: "pointer",
              }}
            >
              ❤️ {post.likes} Likes
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}