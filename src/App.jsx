import { useState } from "react";
import { Header } from "./ui";
import Landing from "./Landing";
import CreateBoard from "./CreateBoard";
import JoinBoard from "./JoinBoard";
import Board from "./Board";

export default function App() {
  // view = which screen to show before a board is open
  const [view, setView] = useState("landing"); // "landing" | "create" | "join"
  // board = { code, name } once someone creates or joins one
  const [board, setBoard] = useState(null);

  const go = (next) => {
    setBoard(null);
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openBoard = (b) => {
    setBoard(b);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app">
      <Header view={board ? "board" : view} go={go} />
      {board && <Board board={board} onLeave={() => go("landing")} />}
      {!board && view === "landing" && <Landing go={go} />}
      {!board && view === "create" && (
        <CreateBoard onEnterBoard={openBoard} go={go} />
      )}
      {!board && view === "join" && (
        <JoinBoard onEnterBoard={openBoard} go={go} />
      )}
    </div>
  );
}