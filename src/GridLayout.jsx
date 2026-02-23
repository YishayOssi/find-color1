import React, { useRef, useState } from "react";
import Cell from "./comps/Cell";

export default function GridLayout() {
  const randomRef = useRef(Math.floor(Math.random() * 100) + 1);
  console.log(randomRef.current);

  const [count, setCount] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const board = [];
  for (let i = 1; i < 101; i++) {
    board.push(i);
  }

  return (
    <>
      <h2>Find the Secret Color!</h2>
      <div className="board">
        {board.map((i) => (
          <Cell
            key={i}
            id={i === randomRef.current ? "secret" : `${i}`}
            setCount={setCount}
            isGameOver={isGameOver}
            setIsGameOver={setIsGameOver}
            randomRef={randomRef}
          />
        ))}
      </div>
      <h3>Clicks: {count}</h3>
    </>
  );
}
