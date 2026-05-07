export default function PostCard({ post }) {
  return (
    <div
      style={{
        background: "#1e293b",
        color: "white",
        borderRadius: "20px",
        overflow: "hidden",
        marginBottom: "20px",
      }}
    >
      <div style={{ padding: "20px" }}>
        <h3>{post.user}</h3>
        <p>{post.caption}</p>
      </div>

      <img
        src={post.image}
        alt="post"
        style={{
          width: "100%",
          height: "400px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "20px" }}>
        ❤️ {post.likes} Likes
      </div>
    </div>
  );
}