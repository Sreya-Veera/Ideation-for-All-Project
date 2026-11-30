import { useState } from "react";
import { AppButton } from "./ui";
import { API } from "./config";

export default function JoinBoard({ onEnterBoard, go }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/boards/${code.trim()}`);
      if (res.status === 404) {
        setError("No board with that code. Check it and try again.");
        return;
      }
      if (!res.ok) throw new Error("Server returned " + res.status);
      const board = await res.json();
      onEnterBoard(board); // board = { code, name, ... }
    } catch {
      setError("Could not reach the server. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="center-page">
      <form className="join-card" onSubmit={submit}>
        <button type="button" className="back-link" onClick={() => go("landing")}>
          ← go back
        </button>
        <p className="eyebrow">you&apos;ve got an invite</p>
        <h1>got a code?</h1>
        <p>Enter the code your board owner shared with you.</p>
        <label>
          invite code
          <input
            autoFocus
            value={code}
            onChange={(event) => {
              setCode(event.target.value.toUpperCase());
              setError("");
            }}
            placeholder="7DBC4B"
            maxLength={6}
          />
        </label>
        {loading && <p>Looking for your board… the first request can take up to a minute.</p>}
        {error && <p className="error-message">{error}</p>}
        <AppButton type="submit" disabled={loading || !code.trim()}>
          join the board
        </AppButton>
      </form>
    </main>
  );
}