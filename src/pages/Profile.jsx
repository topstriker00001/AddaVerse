import { useState } from "react";

export default function Profile() {
  const [bio, setBio] = useState("");
  const [image, setImage] = useState(null);
  const [posts, setPosts] = useState([]);

  const uploadImage = (e) => {
    setImage(URL.createObjectURL(e.target.files[0]));
  };

  const addPost = (e) => {
    const file = e.target.files[0];
    setPosts([...posts, URL.createObjectURL(file)]);
  };

  return (
    <div style={{ padding: "20px" }}>
      
      {/* PROFILE HEADER */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <img
          src={image || "https://via.placeholder.com/100"}
          width="100"
          height="100"
          style={{ borderRadius: "50%" }}
        />

        <input type="file" onChange={uploadImage} />

        <div>
          <h2>Username</h2>

          {/* Followers / Following */}
          <div style={{ display: "flex", gap: "10px" }}>
            <span>Posts: {posts.length}</span>
            <span>Followers: 120</span>
            <span>Following: 80</span>
          </div>
        </div>
      </div>

      {/* BIO */}
      <div style={{ marginTop: "20px" }}>
        <textarea
          placeholder="Add bio..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
      </div>

      {/* ADD POST */}
      <div style={{ marginTop: "20px" }}>
        <input type="file" onChange={addPost} />
      </div>

      {/* POSTS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px", marginTop: "20px" }}>
        {posts.map((p, i) => (
          <img key={i} src={p} width="100%" />
        ))}
      </div>

    </div>
  );
}