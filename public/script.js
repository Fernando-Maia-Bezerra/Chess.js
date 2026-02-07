let board = [];
let selectedPiece;
let pieceMoves = [];

const pieces = ["pawn", "rook", "knight", "bishop", "queen", "king"]
const yourPieces = {}

function createGame() {

}

function createBoard() {
    for (let row = 0; row < 8; row++) {
        board.push([])
        for (let col = 0; col < 8; col++) {
            board[row].push(null)
        }
    }
    console.log(board)
    boardSetup()
}

function boardSetup() {
    board[0][0] = pieces[0] //pawn 1x1
    Object.assign(yourPieces, {pawn: [0, 0]})
    selectPiece()
}

function selectPiece() {
    selectedPiece = yourPieces[0]
}

function movePiece(info) {
    const posX = yourPieces["pawn"][1]
    const posY = yourPieces["pawn"][0]
    const whereX = posX + info[0]
    const whereY = posY + info[1]
    const piece = board[posY][posX]

    try {
        board[whereY][whereX] = piece
        board[posY][posX] = null
        yourPieces.pawn = [whereY, whereX]
        console.clear()
        showBoard()
    }
    catch(error) {
        console.log("Não é possível mover")
    }
}

function showBoard() {
    console.table(board)
}

function localGame() {
    const canvasClass = document.querySelector(".game")
    const main = document.getElementsByTagName("main")[0]

    main.style.display = 'none'
    canvasClass.style.display = 'flex'
}

createBoard()
