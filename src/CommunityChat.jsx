import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, addDoc, onSnapshot, serverTimestamp } from "firebase/firestore";

function CommunityChat() {
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "messages"), (snapshot) => {
      setMessages(snapshot.docs.map((doc) => doc.data()));
    });
    return () => unsub();
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    await addDoc(collection(db, "messages"), {
      text: newMsg,
      createdAt: serverTimestamp(),
      user: "Anonymous"
    });
    setNewMsg("");
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="h-80 overflow-y-auto bg-gray-100 rounded p-3">
        {messages.map((msg, i) => (
          <div key={i} className="p-2 my-1 bg-white rounded shadow">
            <span className="font-bold">{msg.user}: </span>{msg.text}
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex mt-3">
        <input
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          className="flex-1 border px-3 py-2 rounded-l"
          placeholder="Type a message..."
        />
        <button className="bg-blue-500 text-white px-4 rounded-r">Send</button>
      </form>
    </div>
  );
}

export default CommunityChat;
