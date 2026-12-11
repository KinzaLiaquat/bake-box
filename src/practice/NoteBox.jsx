
import { useState, useEffect } from "react";

function NoteBox() {
  // States
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  // Computed value
  const characters = text.length;

  // Auto-save effect
  useEffect(() => {
    if (text === "") {
      setStatus("");
      return;
    }

    setStatus("Typing...");

    const timer = setTimeout(() => {
      setStatus("Saved ✓");
    }, 1000);

    return () => clearTimeout(timer);

  }, [text]);

  return (
    <div>
      <h2>Auto-Save Note</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your note here..."
        rows="5"
      />

      <p>{characters} characters</p>

      <h3>{status}</h3>
    </div>
  );
}

export default NoteBox;
