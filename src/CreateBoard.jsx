import { useState } from "react";
import { AppButton } from "./ui";
import { API } from "./config";

export default function CreateBoard({ onEnterBoard, go }) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/boards`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!res.ok) throw new Error("Server returned " + res.status);
      const board = await res.json();
      onEnterBoard(board); // board = { code, name, ... }
    } catch {
      setError(
        "Could not create the board. The server may be waking up, so try again in a moment."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="center-page">
      <form className="panel-form panel-form--wide" onSubmit={submit}>
        <button type="button" className="back-link" onClick={() => go("landing")}>
          ← back
        </button>
        <p className="eyebrow">blank wall, endless possibility</p>
        <h1>start a board</h1>
        <label>
          board name
          <input
            autoFocus
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. spring campaign"
          />
        </label>
        {loading && (
          <p>Creating your board… the first request can take up to a minute.</p>
        )}
        {error && <p className="error-message">{error}</p>}
        <AppButton type="submit" disabled={loading || !name.trim()}>
          create my board
        </AppButton>
      </form>
    </main>
  );
}