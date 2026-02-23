import React from 'react'

export default function GridLayout() {
  const board = []
  let count = 0
  for(let i = 1; i < 101; i++){
    board.push(i)
  }

return (
    <>
      <h2>Find the Secret Color!</h2>
      <div className='board'>
        {board.map((i) => (
          <div key={i} className='cell'></div>
        ))}
      </div>
      <h3>Clicks: {count}</h3>
    </>
  );
}

