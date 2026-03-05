import React from 'react';
import Square from './Square';

export default function Board({ xIsNext, squares, onPlay, winningLine }) {
    function handleClick(i) {
        if (squares[i] || winningLine) {
            return;
        }
        const nextSquares = squares.slice();
        if (xIsNext) {
            nextSquares[i] = 'X';
        } else {
            nextSquares[i] = 'O';
        }
        onPlay(nextSquares);
    }

    const renderSquare = (i) => {
        return (
            <Square
                key={i}
                value={squares[i]}
                onClick={() => handleClick(i)}
                isWinningSquare={winningLine?.includes(i)}
            />
        );
    };

    const boardElements = [];
    for (let row = 0; row < 3; row++) {
        const boardRow = [];
        for (let col = 0; col < 3; col++) {
            boardRow.push(renderSquare(row * 3 + col));
        }
        boardElements.push(
            <div key={row} className="board-row">
                {boardRow}
            </div>
        );
    }

    return (
        <>
            <div className="board">
                {boardElements}
            </div>
        </>
    );
}
