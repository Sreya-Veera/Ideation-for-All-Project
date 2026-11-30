import { useEffect, useState } from "react";
import { socket } from "./socket";
import { AppButton } from "./ui";
import "./board.css";

const COLORS = ["lime", "blue", "pink"];

// A new, unique label for a group of notes.
const makeGroupId = () =>
  "g-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export default function Board({ board, onLeave }) {
  const boardId = board.code;
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const [selected, setSelected] = useState([]); // ids of notes ticked for grouping

  useEffect(() => {
    const onState = (all) => setNotes(all);
    const onAdded = (note) => setNotes((prev) => [...prev, note]);
    const onUpdated = (u) =>
      setNotes((prev) => prev.map((n) => (n._id === u._id ? u : n)));
    // The server says: these notes now belong to this group (or null = ungrouped).
    const onGrouped = ({ noteIds, groupId }) =>
      setNotes((prev) =>
        prev.map((n) => (noteIds.includes(n._id) ? { ...n, groupId } : n))
      );
    // Someone deleted a note: drop it, and untick it if it was selected.
    const onDeleted = ({ id }) => {
      setNotes((prev) => prev.filter((n) => n._id !== id));
      setSelected((prev) => prev.filter((x) => x !== id));
    };

    socket.on("board-state", onState);
    socket.on("note-added", onAdded);
    socket.on("note-updated", onUpdated);
    socket.on("notes-grouped", onGrouped);
    socket.on("note-deleted", onDeleted);
    socket.emit("join-board", boardId);

    return () => {
      socket.off("board-state", onState);
      socket.off("note-added", onAdded);
      socket.off("note-updated", onUpdated);
      socket.off("notes-grouped", onGrouped);
      socket.off("note-deleted", onDeleted);
    };
  }, [boardId]);

  function addNote(event) {
    event.preventDefault();
    if (!text.trim()) return;
    socket.emit("add-note", { boardId, text: text.trim(), x: 0, y: 0 });
    setText("");
  }

  function toggleSelect(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function groupSelected() {
    if (selected.length < 2) return;
    socket.emit("group-notes", {
      noteIds: selected,
      groupId: makeGroupId(),
      boardId,
    });
    setSelected([]);
  }

  function ungroup(noteIds) {
    socket.emit("group-notes", { noteIds, groupId: null, boardId });
  }

  function deleteNote(note) {
    if (!window.confirm(`Delete "${note.text}"? Everyone on this board will lose it.`)) return;
    socket.emit("delete-note", { id: note._id, boardId });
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

  // Split notes into loose notes and groups. Each note's color comes from its
  // id, so colors don't jump around when notes are grouped or deleted.
  const colorOf = (id) =>
    COLORS[[...String(id)].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % COLORS.length];
  const loose = notes.filter((n) => !n.groupId);
  const groupIds = [...new Set(notes.filter((n) => n.groupId).map((n) => n.groupId))];
  const groups = groupIds.map((gid) => ({
    id: gid,
    notes: notes.filter((n) => n.groupId === gid),
  }));

  const renderNote = (n) => {
    const isSelected = selected.includes(n._id);
    return (
      <div
        key={n._id}
        className={`idea-note note-${colorOf(n._id)}${isSelected ? " is-selected" : ""}`}
      >
        <button
          className={`select-note${isSelected ? " select-note--on" : ""}`}
          aria-label={isSelected ? "Unselect this idea" : "Select this idea to group"}
          aria-pressed={isSelected}
          onClick={() => toggleSelect(n._id)}
        >
          {isSelected ? "✓" : ""}
        </button>
        <strong>{n.text}</strong>
        <div className="note-actions">
          <button
            className="vote-button"
            aria-label="Vote for this idea"
            onClick={() => socket.emit("vote", { id: n._id, boardId })}
          >
            👍 {n.votes}
          </button>
          <button
            className="note-delete"
            aria-label="Delete this idea"
            onClick={() => deleteNote(n)}
          >
            delete
          </button>
        </div>
      </div>
    );
  };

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

        {notes.length > 1 && (
          <div className="group-bar">
            <p>
              {selected.length === 0
                ? "Tick two or more ideas to group them."
                : `${selected.length} selected`}
            </p>
            <div>
              {selected.length > 0 && (
                <button type="button" onClick={() => setSelected([])}>
                  clear
                </button>
              )}
              <button
                type="button"
                className="group-bar__go"
                disabled={selected.length < 2}
                onClick={groupSelected}
              >
                group selected
              </button>
            </div>
          </div>
        )}

        {notes.length === 0 && (
          <p className="empty-note">No ideas yet. Add the first one above.</p>
        )}

        {groups.map((g, i) => (
          <div className="group-box" key={g.id}>
            <div className="group-box__head">
              <h3>
                group {i + 1}
                <span>
                  {g.notes.length} ideas ·{" "}
                  {g.notes.reduce((sum, n) => sum + (n.votes || 0), 0)} votes
                </span>
              </h3>
              <button
                type="button"
                onClick={() => ungroup(g.notes.map((n) => n._id))}
              >
                ungroup
              </button>
            </div>
            <div className="note-wall">
              {g.notes.map(renderNote)}
            </div>
          </div>
        ))}

        {loose.length > 0 && (
          <div className="note-wall">
            {loose.map(renderNote)}
          </div>
        )}
      </section>
    </main>
  );
}