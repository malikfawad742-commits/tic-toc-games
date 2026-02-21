let turn = 'X'; // Internal logic ke liye X aur O hi rahega
let fawad = "Fawad";
let humas = "Humas";
let gameState = ["", "", "", "", "", "", "", "", ""];
let active = true;

const statusDisplay = document.getElementById('status');
const cells = document.querySelectorAll('.cell');

function makeMove(cell, index) {
    // Agar cell pehle se bhara ho ya game khatam ho chuki ho to kuch na karein
    if (gameState[index] !== "" || !active) return;

    // Board update karein
    gameState[index] = turn;
    cell.innerText = turn;
    cell.classList.add(turn.toLowerCase());

    if (checkWin()) {
        let winner = (turn === 'X') ? fawad : humas;
        statusDisplay.innerHTML = `<span style="color: #fbbf24">🎉 ${winner} Jeet Gaya!</span>`;
        active = false;
    } else if (!gameState.includes("")) {
        statusDisplay.innerText = "Match Draw! 🤝";
        active = false;
    } else {
        // Turn badlein
        turn = (turn === 'X') ? 'O' : 'X';
        let nextPlayer = (turn === 'X') ? fawad : humas;
        statusDisplay.innerText = `${nextPlayer}'s Turn`;
    }
}

function checkWin() {
    const wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical
        [0, 4, 8], [2, 4, 6]             // Diagonal
    ];
    return wins.some(pattern => {
        const [a, b, c] = pattern;
        return gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c];
    });
}

function resetGame() {
    turn = 'X';
    gameState = ["", "", "", "", "", "", "", "", ""];
    active = true;
    statusDisplay.innerText = "Fawad's Turn (X)";
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o');
    });
}