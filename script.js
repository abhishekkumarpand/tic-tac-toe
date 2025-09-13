document.addEventListener('DOMContentLoaded', () => {
    
    // --- Get DOM Elements ---
    const cells = document.querySelectorAll('.cell');
    const statusText = document.getElementById('statusText');
    const restartBtn = document.getElementById('restartBtn');
    const gameBoard = document.getElementById('gameBoard');

    // --- Game State Variables ---
    let currentPlayer = 'X';
    let gameActive = true;
    let boardState = ["", "", "", "", "", "", "", "", ""];

    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical
        [0, 4, 8], [2, 4, 6]             // Diagonal
    ];

    // --- Functions ---

    /**
     * Handles the logic when a cell is clicked.
     */
    function handleCellClick(e) {
        // Find the main '.cell' element, even if the click hit an inner face
        const clickedCell = e.target.closest('.cell'); 
        
        if (!clickedCell) return; // Clicked outside a cell

        const cellIndex = parseInt(clickedCell.getAttribute('data-index'));

        // If cell is already filled (boardState) or game is over, do nothing
        if (boardState[cellIndex] !== "" || !gameActive) {
            return;
        }

        // --- Update State and UI ---
        updateBoardState(cellIndex);
        updateCellUI(clickedCell, cellIndex);

        checkWinner();
    }

    /**
     * Updates the internal game state array.
     */
    function updateBoardState(index) {
        boardState[index] = currentPlayer;
    }

    /**
     * Updates the DOM to show the new piece and trigger the flip animation.
     */
    function updateCellUI(cell, index) {
        const flipper = cell.querySelector('.cell-flipper');
        const backFace = flipper.querySelector('.face-back');

        // Set the piece on the back face
        backFace.textContent = currentPlayer;
        backFace.classList.add(currentPlayer.toLowerCase()); // Adds '.x' or '.o' for styling

        // Trigger the CSS flip animation
        flipper.classList.add('is-flipped');
        
        // Mark the cell as "occupied" to prevent hover effects and re-clicks
        cell.classList.add('occupied');
    }

    /**
     * Checks if the current player has won or if the game is a draw.
     */
    function checkWinner() {
        let roundWon = false;
        let winningCells = [];

        for (let i = 0; i < winConditions.length; i++) {
            const condition = winConditions[i];
            const cellA = boardState[condition[0]];
            const cellB = boardState[condition[1]];
            const cellC = boardState[condition[2]];

            if (cellA === "" || cellB === "" || cellC === "") {
                continue; // This win condition isn't met (empty cells)
            }

            if (cellA === cellB && cellB === cellC) {
                roundWon = true;
                winningCells = condition; // Store the winning line
                break;
            }
        }

        if (roundWon) {
            statusText.textContent = `${currentPlayer} Wins!`;
            gameActive = false;
            
            // Highlight winning cells and flatten board
            winningCells.forEach(index => {
                cells[index].classList.add('win');
            });
            gameBoard.classList.add('game-over');
            return;
        }

        // Check for Draw (all cells filled, no winner)
        if (!boardState.includes("")) {
            statusText.textContent = "It's a Draw!";
            gameActive = false;
            gameBoard.classList.add('game-over');
            return;
        }

        // If no winner and no draw, pass the turn
        swapPlayer();
    }

    /**
     * Swaps the active player from X to O or O to X.
     */
    function swapPlayer() {
        currentPlayer = (currentPlayer === 'X') ? 'O' : 'X';
        statusText.textContent = `${currentPlayer}'s Turn`;
    }

    /**
     * Resets the entire game to its initial state.
     */
    function restartGame() {
        // Reset game state
        currentPlayer = 'X';
        gameActive = true;
        boardState = ["", "", "", "", "", "", "", "", ""];
        statusText.textContent = `${currentPlayer}'s Turn`;
        
        // Reset UI
        cells.forEach(cell => {
            cell.classList.remove('occupied', 'win');
            
            const flipper = cell.querySelector('.cell-flipper');
            const backFace = flipper.querySelector('.face-back');

            // Remove flip animation and clear back face
            flipper.classList.remove('is-flipped');
            backFace.classList.remove('x', 'o');
            backFace.textContent = '';
        });
        
        // Re-tilt the board
        gameBoard.classList.remove('game-over');
    }

    // --- Event Listeners ---
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    restartBtn.addEventListener('click', restartGame);
});