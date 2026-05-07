import { useState } from "react";

export default function Messages() {
  const [selectedChat, setSelectedChat] =
    useState("Nishant");

  const [messageInput, setMessageInput] =
    useState("");

  const [chats, setChats] = useState({
    Nishant: [
      {
        sender: "Nishant",
        text: "Hey bro 🔥",
      },
      {
        sender: "You",
        text: "What's up?",
      },
    ],

    Ayush: [
      {
        sender: "Ayush",
        text: "Working on AddaVerse?",
      },
    ],

    Aman: [],
    Raj: [],
  });

  const users = Object.keys(chats);

  function sendMessage() {
    if (messageInput.trim() === "") return;

    const newMessage = {
      sender: "You",
      text: messageInput,
    };

    setChats({
      ...chats,

      [selectedChat]: [
        ...chats[selectedChat],
        newMessage,
      ],
    });

    setMessageInput("");
  }

  return (
    <div
      style={{
        display: "flex",
        height: "calc(100vh - 140px)",
        background: "#000",
        color: "white",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "320px",
          borderRight: "1px solid #222",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            padding: "20px",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          Messages
        </div>

        {users.map((user) => (
          <div
            key={user}
            onClick={() =>
              setSelectedChat(user)
            }
            style={{
              padding: "18px",
              cursor: "pointer",
              background:
                selectedChat === user
                  ? "#111827"
                  : "transparent",
              borderBottom:
                "1px solid #111",
            }}
          >
            <h3>{user}</h3>

            <p style={{ color: "gray" }}>
              Open Chat
            </p>
          </div>
        ))}
      </div>

      {/* Chat Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            height: "80px",
            borderBottom: "1px solid #222",
            display: "flex",
            alignItems: "center",
            paddingLeft: "25px",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          {selectedChat}
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px",
          }}
        >
          {chats[selectedChat].map(
            (msg, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent:
                    msg.sender === "You"
                      ? "flex-end"
                      : "flex-start",
                  marginBottom: "15px",
                }}
              >
                <div
                  style={{
                    background:
                      msg.sender === "You"
                        ? "#2563eb"
                        : "#1f2937",

                    padding: "12px 18px",
                    borderRadius: "20px",
                    maxWidth: "300px",
                    fontSize: "16px",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            )
          )}
        </div>

        {/* Input */}
        <div
          style={{
            padding: "20px",
            borderTop: "1px solid #222",
            display: "flex",
            gap: "10px",
          }}
        >
          <input
            value={messageInput}
            onChange={(e) =>
              setMessageInput(e.target.value)
            }
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: "15px",
              borderRadius: "30px",
              border: "none",
              outline: "none",
              background: "#111827",
              color: "white",
              fontSize: "16px",
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              padding: "15px 25px",
              borderRadius: "30px",
              border: "none",
              background: "#2563eb",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}