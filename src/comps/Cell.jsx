import React, { useEffect, useState } from "react";

export default function Cell({ id, setCount, isGameOver, setIsGameOver, randomRef }) {
  const [isClicked, setIsClicked] = useState(false);
  const [isSecret, setIsSecret] = useState(false);

  useEffect(() => {
    if (isClicked && id === "secret") {
        setIsSecret(true);
        setIsGameOver(true);
        setTimeout(() => {
            location.reload();
        }, 2500)
    }
  }, [isClicked]);

  return (
    <>
      {!isClicked && (
        <div
          id={id}
          className="cell"
          onClick={() => {
            if(isGameOver){
                return;
            }
            setIsClicked(true);
            setCount((prev) => prev + 1);
          }}
        ></div>
      )}
      {isClicked && (
        <div id={id} className={isSecret ? "secretCell" : "changeCell"}></div>
      )}
    </>
  );
}
