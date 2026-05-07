export default function CreatePost({
  newPost,
  setNewPost,
  addPost,
}) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "20px",
        marginBottom: "20px",
      }}
    >
      <h1 style={{ color: "white" }}>Create Post</h1>

      <textarea
        value={newPost}
        onChange={(e) => setNewPost(e.target.value)}
        placeholder="What are you doing?"
        style={{
          width: "100%",
          height: "100px",
          marginTop: "10px",
          padding: "10px",
          background: "#1b1e24ff",
          color: "white",
          border: "1px solid gray",
          borderRadius: "10px",
        }}
      />

      <button
        onClick={addPost}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Post Now
      </button>
    </div>
  );
}