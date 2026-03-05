import React, { useState } from 'react';
import Board from './Board';

export default function Game() {
    const [history, setHistory] = useState([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState(0);

    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove];
    const { winner, winningLine } = calculateWinner(currentSquares);

    function handlePlay(nextSquares) {
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

    function jumpTo(nextMove) {
        setCurrentMove(nextMove);
    }

    let status;
    if (winner) {
        status = `Winner: ${winner}`;
    } else if (!currentSquares.includes(null)) {
        status = "Draw!";
    } else {
        status = `Next player: ${xIsNext ? 'X' : 'O'}`;
    }

    const moves = history.map((squares, move) => {
        let description;
        if (move > 0) {
            description = `Go to move #${move}`;
        } else {
            description = 'Go to game start';
        }
        return (
            <li key={move}>
                <button
                    className={`history-btn ${move === currentMove ? 'active' : ''}`}
                    onClick={() => jumpTo(move)}>
                    {description}
                </button>
            </li>
        );
    });

    return (
        <div className="game-wrapper">
            <div className="game">
                <div className="game-header">
                    <h1>Premium Tic Tac Toe</h1>
                </div>
                <div className="game-body">
                    <div className="game-board-container">
                        <div className={`status ${winner ? 'status-winner' : (currentSquares.includes(null) ? '' : 'status-draw')}`}>{status}</div>
                        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} winningLine={winningLine} />
                    </div>
                    <div className="game-info">
                        <h3>Move History</h3>
                        <ol>{moves}</ol>
                    </div>
                </div>
            </div>
        </div>
    );
}

function calculateWinner(squares) {
    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
        [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return { winner: squares[a], winningLine: lines[i] };
        }
    }
    return { winner: null, winningLine: null };
}
