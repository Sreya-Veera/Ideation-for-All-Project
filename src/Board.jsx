import { useEffect, useState } from "react";
import { socket } from "./socket";
import { AppButton } from "./ui";
import "./board.css";

const COLORS = ["lime", "blue", "pink"];

export default function Board({ board, onLeave }) {
  const boardId = board.code;
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onState = (all) => setNotes(all);
    const onAdded = (note) => setNotes((prev) => [...prev, note]);
    const onUpdated = (u) =>
      setNotes((prev) => prev.map((n) => (n._id === u._id ? u : n)));

    socket.on("board-state", onState);
    socket.on("note-added", onAdded);
    socket.on("note-updated", onUpdated);
    socket.emit("join-board", boardId);

    return () => {
      socket.off("board-state", onState);
      socket.off("note-added", onAdded);
      socket.off("note-updated", onUpdated);
    };
  }, [boardId]);

  function addNote(event) {
    event.preventDefault();
    if (!text.trim()) return;
    socket.emit("add-note", { boardId, text: text.trim(), x: 0, y: 0 });
    setText("");
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(boardId);
    } catch {
      // Clipboard can be blocked; the code is still visible on the button.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className="board-page">
      <div className="board-toolbar">
        <button className="back-link" onClick={onLeave}>
          ← leave board
        </button>
        <div className="board-toolbar__actions">
          <AppButton variant="secondary" onClick={copyCode}>
            {copied ? "code copied" : `invite · ${boardId}`}
          </AppButton>
        </div>
      </div>

      <header className="board-heading">
        <p className="eyebrow">live brainstorm</p>
        <h1>{board.name || "Untitled board"}</h1>
        <p>Share the code {boardId} so your people can join.</p>
      </header>

      <section className="idea-column idea-wall">
        <div className="idea-column__heading">
          <div>
            <span>{notes.length}</span>
            <h2>ideas</h2>
          </div>
        </div>

        <form className="new-note-form" onSubmit={addNote}>
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="your big idea"
          />
          <div>
            <button type="submit">stick it</button>
          </div>
        </form>

        {notes.length === 0 ? (
          <p className="empty-note">No ideas yet. Add the first one above.</p>
        ) : (
          <div className="note-wall">
            {notes.map((n, i) => (
              <div
                className={`idea-note note-${COLORS[i % COLORS.length]}`}
                key={n._id}
              >
                <strong>{n.text}</strong>
                <button
                  className="vote-button"
                  aria-label="Vote for this idea"
                  onClick={() => socket.emit("vote", { id: n._id, boardId })}
                >
                  👍 {n.votes}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}