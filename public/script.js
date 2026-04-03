function createPiece(type, quantityPieces, color) {
    const icons = {
        w: {pawn: "♙", rook: "♖", bishop: "♗", knight: "♘", queen: "♕", king: "♔"},
        b: {pawn: "♟", rook: "♜", bishop: "♝", knight: "♞", queen: "♛", king: "♚"}
    }
    return {
        ID: quantityPieces,
        type: type,
        color: color,
        icon: icons[color][type]
    }
}

let selectedPiece;
let colorTurn = "w"
const allowedMoves = [];
const board = createBoard()
boardSetup()

function createBoard() {
    return [
        Array(8),
        Array(8),
        Array(8),
        Array(8),
        Array(8),
        Array(8),
        Array(8),
        Array(8),
    ]
}

function boardSetup() {
    let pieceQuantity = 0

    board[0] = [ createPiece("rook", pieceQuantity++, "w"), createPiece("knight", pieceQuantity++, "w"),
                    createPiece("bishop", pieceQuantity++, "w"), createPiece("queen", pieceQuantity++, "w"),
                    createPiece("king", pieceQuantity++, "w"), createPiece("bishop", pieceQuantity++, "w"),
                    createPiece("knight", pieceQuantity++, "w"), createPiece("rook", pieceQuantity++, "w")
    ]

    for (let row = 0; row <=7; row++) {
        board[1][row] = createPiece("pawn", pieceQuantity, "w")
        pieceQuantity++
        board[6][row] = createPiece("pawn", pieceQuantity, "b")
        pieceQuantity++
    }

    board[7] = [ createPiece("rook", pieceQuantity++, "b"), createPiece("knight", pieceQuantity++, "b"),
                    createPiece("bishop", pieceQuantity++, "b"), createPiece("queen", pieceQuantity++, "b"),
                    createPiece("king", pieceQuantity++, "b"), createPiece("bishop", pieceQuantity++, "b"),
                    createPiece("knight", pieceQuantity++, "b"), createPiece("rook", pieceQuantity++, "b")
    ]

    showBoard()

}

function showBoard() {
    console.clear()
    const printBoard = createBoard()

    for (let row in board) {
        for (let cell in board) { 
            const piece = board[row][cell]
            if (piece) {
                printBoard[row][cell] = piece.icon
            }
        }
    }

    for (let moveSuggest of allowedMoves) {
        if (printBoard[moveSuggest[0]][moveSuggest[1]]) 
            printBoard[moveSuggest[0]][moveSuggest[1]] = "*"
        else 
            printBoard[moveSuggest[0]][moveSuggest[1]] = "°"
    }

    console.table(printBoard)
    console.log("Vez de " + (colorTurn == "w" ? "branco" : "preto"))
}

function selectPiece(x, y) {
    if (board[y][x]) {
        if (board[y][x].color === colorTurn) {
            selectedPiece = [y, x]
            calculeAllowedMoves()
        }
        else console.log("Não é possível selecionar uma peça do seu oponente")
    }
    else console.log("Não é possível selecionar esta célula")
}

function calculeAllowedMoves() {
    if (!selectedPiece) return
    allowedMoves.length = 0

    const piece = board[selectedPiece[0]][selectedPiece[1]]
    const type = piece.type
    const color = piece.color
    const curY = selectedPiece[0]
    const curX = selectedPiece[1]
    const unfilteredMoves = []
    const obstacles = []

    if (type === "pawn") {
        if (color === "w") unfilteredMoves.push([(curY + 1), curX])
        else  unfilteredMoves.push([(curY - 1), curX])
    }
    if (type === "rook") {
        for (let row = 0; row <= 7; row++) {
            unfilteredMoves.push([curY, row], [row, curX])
        }
    }
    if (type === "bishop") {
        for (let row = 0; row <= 7; row++) {
            unfilteredMoves.push([curY + row, curX + row], [curY + row, curX - row], [curY - row, curX + row], [curY - row, curX - row])
        }
    }
    if (type === "knight") {
        unfilteredMoves.push([curY + 2, curX + 1], [curY + 2, curX - 1],
            [curY - 2, curX + 1], [curY - 2, curX - 1],
            [curY + 1, curX + 2], [curY + 1, curX - 2],
            [curY - 1, curX + 2], [curY - 1, curX - 2])
    }
    if (type === "queen") {
        for (let row = 0; row <= 7; row++) {
            unfilteredMoves.push([curY, row], [row, curX])
            unfilteredMoves.push([curY + row, curX + row], [curY + row, curX - row], [curY - row, curX + row], [curY - row, curX - row])
        }
    }
    if (type === "king") {
        unfilteredMoves.push([curY + 1, curX], [curY, curX + 1],
            [curY -1, curX], [curY, curX -1],
            [curY + 1, curX + 1], [curY - 1, curX - 1],
            [curY + 1, curX - 1], [curY - 1, curX + 1],  

        )
    }

    console.log(unfilteredMoves)

    for (let move of unfilteredMoves) {
        if (move[0] < 0 || move[0] > 7 || move[1] < 0 || move[1] > 7) continue
        if (allowedMoves.find(v => v.toString() === move.toString())) continue
        if (move.toString() === selectedPiece.toString()) continue
        if (board[move[0]][move[1]]) {
            const cellPiece = board[move[0]][move[1]]
            if (cellPiece.color === piece.color) {
                obstacles.push(move)
                continue
            }
        }

        allowedMoves.push(move)
    }



    console.log(allowedMoves)


    showBoard()
}

function movePiece(x, y) {
    if (!selectedPiece) { console.log("Selecione uma peça para mover"); return };
    
    let curY = selectedPiece[0]
    let curX = selectedPiece[1]
    let piece = board[curY][curX]

    let allowedMove = false;
    for (let move of allowedMoves) {
        if (move.toString() === [y, x].toString()) allowedMove = true
    }

    if (allowedMove) {
        selectedPiece = [y, x]
        board[y][x] = piece
        delete board[curY][curX]

        allowedMoves.length = 0
        colorTurn === "w" ? colorTurn = "b" : colorTurn = "w"

        showBoard()
    }
    else {
        console.log("Este movimento não é permitido.")
    }

}