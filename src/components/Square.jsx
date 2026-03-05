import React from 'react';

export default function Square({ value, onClick, isWinningSquare }) {
    const className = `square ${isWinningSquare ? 'winning' : ''}`;

    // dynamic colored text based on CSS vars defined in index.css
    const style = {
        color: value === 'X' ? 'var(--x-color)' : value === 'O' ? 'var(--o-color)' : 'inherit'
    };

    return (
        <button className={className} onClick={onClick} style={style}>
            {value}
        </button>
    );
}
