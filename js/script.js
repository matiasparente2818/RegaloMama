document.addEventListener('DOMContentLoaded', () => {
    initFlipCards();
    initWordle();
    initMemoryGame();
    initPuzzle();
    initWordSearch();
    initCrossword();
    initAudio();
    initLightbox();
});

// --- AUDIO PLAYER ---
function initAudio() {
    const musicBtn = document.getElementById('floating-music-btn');
    const audio = document.getElementById('bg-music');
    if(musicBtn && audio) {
        musicBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                musicBtn.innerText = "⏸️";
            } else {
                audio.pause();
                musicBtn.innerText = "🎵";
            }
        });
    }
}

// --- TARJETAS GIRATORIAS ---
function initFlipCards() {
    const cards = document.querySelectorAll('.flip-card');
    cards.forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('flipped'));
    });
}

// --- JUEGO 1: WORDLE ---
const WORDS = ["AMOR", "MAMA", "VIDA", "DIOS", "AMEN", "FLOR", "RISA", "TODO", "CASA"];
const SECRET_WORD = WORDS[Math.floor(Math.random() * WORDS.length)];
let wordleAttempts = 0;
const MAX_ATTEMPTS = 6;

function initWordle() {
    const grid = document.getElementById('wordle-grid');
    // Generar grilla
    for (let r = 0; r < MAX_ATTEMPTS; r++) {
        const row = document.createElement('div');
        row.className = 'wordle-row';
        for (let c = 0; c < 4; c++) {
            const box = document.createElement('div');
            box.className = 'letter-box';
            row.appendChild(box);
        }
        grid.appendChild(row);
    }

    const btnGuess = document.getElementById('guess-btn');
    const inputGuess = document.getElementById('guess-input');
    const feedback = document.getElementById('game-feedback');

    btnGuess.addEventListener('click', () => {
        const guess = inputGuess.value.toUpperCase();
        if (guess.length !== 4) {
            feedback.innerText = "¡Tienen que ser 4 letras!";
            return;
        }

        if (wordleAttempts < MAX_ATTEMPTS) {
            const rows = document.querySelectorAll('.wordle-row');
            const currentRow = rows[wordleAttempts];
            const boxes = currentRow.querySelectorAll('.letter-box');

            for (let i = 0; i < 4; i++) {
                const letter = guess[i];
                boxes[i].innerText = letter;

                if (letter === SECRET_WORD[i]) {
                    boxes[i].style.backgroundColor = "#6aaa64";
                    boxes[i].style.borderColor = "#6aaa64";
                } else if (SECRET_WORD.includes(letter)) {
                    boxes[i].style.backgroundColor = "#c9b458";
                    boxes[i].style.borderColor = "#c9b458";
                } else {
                    boxes[i].style.backgroundColor = "#787c7e";
                    boxes[i].style.borderColor = "#787c7e";
                }
                boxes[i].style.color = "white";
            }

            wordleAttempts++;
            inputGuess.value = "";

            if (guess === SECRET_WORD) {
                feedback.innerHTML = "<strong>¡SÍ! Sos la mejor. ❤️</strong>";
                btnGuess.disabled = true;
                confettiEffect();
            } else if (wordleAttempts === MAX_ATTEMPTS) {
                feedback.innerText = `Se acabaron los intentos. La palabra era ${SECRET_WORD}`;
            }
        }
    });
}

// --- JUEGO 2: MEMORY MATCH ---
const memoryImages = [
    'Resources/20220828_195018.jpg',
    'Resources/mamayabuela.jpg',
    'Resources/nosotros.jpg',
    'Resources/viejovieja.jpeg',
    'Resources/IMG_20220501_152958.jpg',
    'Resources/IMG_20220719_230217.jpg'
];

function initMemoryGame() {
    const grid = document.getElementById('memory-grid');
    const feedback = document.getElementById('memory-feedback');
    let cardsArray = [...memoryImages, ...memoryImages];
    // Shuffle
    cardsArray.sort(() => 0.5 - Math.random());

    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    let matches = 0;

    cardsArray.forEach((imgSrc, index) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.image = imgSrc;

        card.innerHTML = `
            <div class="memory-card-inner">
                <div class="memory-front">?</div>
                <div class="memory-back" style="background-image: url('${imgSrc}')"></div>
            </div>
        `;

        card.addEventListener('click', function() {
            if (lockBoard) return;
            if (this === firstCard) return;

            this.classList.add('flipped');

            if (!hasFlippedCard) {
                hasFlippedCard = true;
                firstCard = this;
                return;
            }

            secondCard = this;
            checkForMatch();
        });

        grid.appendChild(card);
    });

    function checkForMatch() {
        let isMatch = firstCard.dataset.image === secondCard.dataset.image;

        if (isMatch) {
            disableCards();
            matches++;
            if (matches === memoryImages.length) {
                feedback.innerHTML = "<strong>¡Encontraste todos los pares! 🎉</strong>";
                confettiEffect();
            }
        } else {
            unflipCards();
        }
    }

    function disableCards() {
        firstCard.removeEventListener('click', null);
        secondCard.removeEventListener('click', null);
        resetBoard();
    }

    function unflipCards() {
        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetBoard();
        }, 1000);
    }

    function resetBoard() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }
}

// --- JUEGO 3: ROMPECABEZAS (PUZZLE) ---
function initPuzzle() {
    const container = document.getElementById('puzzle-container');
    const feedback = document.getElementById('puzzle-feedback');
    const puzzleImages = [
        'Resources/mamayabuela.jpg',
        'Resources/nosotros.jpg',
        'Resources/abuelo.jpg',
        'Resources/viejovieja.jpeg',
        'Resources/20220828_195018.jpg',
        'Resources/IMG_20220501_152958.jpg',
        'Resources/IMG_20220719_230217.jpg',
        'Resources/20221216_181331.jpg'
    ];
    const imageUrl = puzzleImages[Math.floor(Math.random() * puzzleImages.length)];
    const size = 3; // 3x3
    let pieces = [];
    
    // Crear piezas
    for (let i = 0; i < size * size; i++) {
        pieces.push(i);
    }
    
    // Dejar la última vacía y mezclar (asegurando resolubilidad de manera simple: movimientos aleatorios)
    let emptyIndex = 8;
    
    // Mezcla básica
    pieces.sort(() => Math.random() - 0.5);
    emptyIndex = pieces.indexOf(8);

    function renderPuzzle() {
        container.innerHTML = '';
        pieces.forEach((pieceVal, index) => {
            const piece = document.createElement('div');
            piece.classList.add('puzzle-piece');
            
            const row = Math.floor(index / size);
            const col = index % size;
            piece.style.top = `${row * 100}px`;
            piece.style.left = `${col * 100}px`;

            if (pieceVal === 8) {
                piece.classList.add('empty');
            } else {
                const bgRow = Math.floor(pieceVal / size);
                const bgCol = pieceVal % size;
                piece.style.backgroundImage = `url('${imageUrl}')`;
                piece.style.backgroundPosition = `-${bgCol * 100}px -${bgRow * 100}px`;
                
                piece.addEventListener('click', () => movePiece(index));
            }
            
            container.appendChild(piece);
        });
        checkPuzzleWin();
    }

    function movePiece(index) {
        // Verificar si está adyacente al espacio vacío
        const row = Math.floor(index / size);
        const col = index % size;
        const eRow = Math.floor(emptyIndex / size);
        const eCol = emptyIndex % size;

        const isAdjacent = (Math.abs(row - eRow) === 1 && col === eCol) || 
                           (Math.abs(col - eCol) === 1 && row === eRow);

        if (isAdjacent) {
            // Intercambiar
            let temp = pieces[index];
            pieces[index] = pieces[emptyIndex];
            pieces[emptyIndex] = temp;
            emptyIndex = index;
            renderPuzzle();
        }
    }

    function checkPuzzleWin() {
        const isWin = pieces.every((val, index) => val === index);
        if (isWin && document.querySelectorAll('.puzzle-piece').length > 0) {
            feedback.innerHTML = "<strong>¡Armaste la foto perfectamente! 🖼️</strong>";
            confettiEffect();
        }
    }

    renderPuzzle();
}

// --- JUEGO 4: SOPA DE LETRAS ---
function initWordSearch() {
    const grid = document.getElementById('wordsearch-grid');
    const feedback = document.getElementById('wordsearch-feedback');
    const size = 10;
    
    const allWords = ["AMOR", "VIDA", "LINDA", "MAMA", "DIOS", "AMEN", "PAZ", "FE", "LUZ"];
    allWords.sort(() => 0.5 - Math.random());
    const wsWords = allWords.slice(0, 4);
    
    const subtitle = document.querySelector('#wordsearch-grid').previousElementSibling;
    subtitle.innerHTML = `Encontrá palabras que te describen (${wsWords.join(', ')}).`;
    
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let board = Array(size).fill(null).map(() => Array(size).fill(''));
    
    const dirs = [[0,1], [1,0], [1,1], [-1,1]]; 
    for (let w of wsWords) {
        let placed = false;
        let attempts = 0;
        while (!placed && attempts < 100) {
            let dir = dirs[Math.floor(Math.random()*dirs.length)];
            let r = Math.floor(Math.random()*size);
            let c = Math.floor(Math.random()*size);
            let fit = true;
            for (let i=0; i<w.length; i++) {
                let nr = r + i*dir[0], nc = c + i*dir[1];
                if (nr<0 || nr>=size || nc<0 || nc>=size || (board[nr][nc] !== '' && board[nr][nc] !== w[i])) {
                    fit = false; break;
                }
            }
            if (fit) {
                for (let i=0; i<w.length; i++) {
                    board[r + i*dir[0]][c + i*dir[1]] = w[i];
                }
                placed = true;
            }
            attempts++;
        }
    }

    for(let r=0; r<size; r++) {
        for(let c=0; c<size; c++) {
            if(board[r][c] === '') {
                board[r][c] = letters.charAt(Math.floor(Math.random() * letters.length));
            }
        }
    }

    let selectedCells = [];
    let foundWordsCount = 0;
    grid.innerHTML = '';

    for(let r=0; r<size; r++) {
        for(let c=0; c<size; c++) {
            const cell = document.createElement('div');
            cell.className = 'ws-cell';
            cell.innerText = board[r][c];
            cell.dataset.r = r;
            cell.dataset.c = c;
            
            cell.addEventListener('click', () => {
                if(cell.classList.contains('found')) return;
                
                cell.classList.toggle('selected');
                if(cell.classList.contains('selected')) {
                    selectedCells.push(cell);
                } else {
                    selectedCells = selectedCells.filter(c => c !== cell);
                }
                
                checkWordSearch();
            });
            grid.appendChild(cell);
        }
    }

    function checkWordSearch() {
        let currentWord = selectedCells.map(c => c.innerText).join('');
        let currentWordRev = currentWord.split('').reverse().join('');
        
        if (wsWords.includes(currentWord) || wsWords.includes(currentWordRev)) {
            selectedCells.forEach(c => {
                c.classList.remove('selected');
                c.classList.add('found');
            });
            selectedCells = [];
            foundWordsCount++;
            
            if (foundWordsCount === wsWords.length) {
                feedback.innerHTML = "<strong>¡Encontraste todas las palabras! 🔍</strong>";
                confettiEffect();
            }
        }
    }
}

// --- JUEGO 5: CRUCIGRAMA ---
function initCrossword() {
    const container = document.getElementById('crossword-container');
    const cluesHList = document.querySelector('#clues-h ol');
    const cluesVList = document.querySelector('#clues-v ol');

    const layouts = [
        {
            grid: [
                ['', '', 'V1', 'I', 'D', 'A2', '', '', 'M3'],
                ['', '', '', '', '', 'M', '', '', 'A'],
                ['A4', 'B', 'R', 'A', 'Z', 'O', '', '', 'M'],
                ['', '', '', '', '', 'R5', 'I', 'S', 'A']
            ],
            cols: 9, rows: 4,
            h: [{n:1, t:"Nuestra aventura favorita (4)"}, {n:4, t:"Una demostración de cariño (6)"}, {n:5, t:"Lo que me contagiás siempre (4)"}],
            v: [{n:2, t:"El sentimiento más fuerte (4)"}, {n:3, t:"La mejor del mundo (4)"}]
        },
        {
            grid: [
                ['M1', 'A', 'M2', 'A'],
                ['', '', 'A', ''],
                ['', '', 'R3', 'I', 'S', 'A'],
                ['', '', 'I', ''],
                ['', '', 'A4', 'M', 'E', 'N']
            ],
            cols: 6, rows: 5,
            h: [{n:1, t:"La reina de la casa (4)"}, {n:3, t:"Siempre me sacas una (4)"}, {n:4, t:"Así sea (4)"}],
            v: [{n:2, t:"La madre de Jesús (5)"}]
        },
        {
            grid: [
                ['', 'F1', 'E'],
                ['', 'A2', ''],
                ['', 'M', ''],
                ['', 'I', ''],
                ['L3', 'U', 'Z'],
                ['', 'I', ''],
                ['A4', 'M', 'E', 'N']
            ],
            cols: 4, rows: 7,
            h: [{n:1, t:"Lo que nos mueve (2)"}, {n:3, t:"Lo que sos para mi (3)"}, {n:4, t:"Así sea (4)"}],
            v: [{n:2, t:"Nuestro mayor tesoro (7)"}]
        }
    ];

    const currentLayout = layouts[Math.floor(Math.random() * layouts.length)];
    
    cluesHList.innerHTML = '';
    cluesVList.innerHTML = '';
    currentLayout.h.forEach(c => {
        cluesHList.innerHTML += `<li data-num="${c.n}">${c.t}</li>`;
    });
    currentLayout.v.forEach(c => {
        cluesVList.innerHTML += `<li data-num="${c.n}">${c.t}</li>`;
    });

    container.style.gridTemplateColumns = `repeat(${currentLayout.cols}, 35px)`;
    container.innerHTML = '';
    
    for(let r=0; r<currentLayout.rows; r++) {
        for(let c=0; c<currentLayout.cols; c++) {
            let cellVal = '';
            if (currentLayout.grid[r] && currentLayout.grid[r][c]) {
                cellVal = currentLayout.grid[r][c];
            }
            const cell = document.createElement('div');
            cell.className = 'cw-cell';
            
            if (cellVal === '') {
                cell.classList.add('empty');
            } else {
                const input = document.createElement('input');
                input.type = 'text';
                input.maxLength = 1;
                input.className = 'cw-input';
                input.dataset.expected = cellVal.charAt(0);
                
                if (cellVal.length > 1) {
                    const num = document.createElement('span');
                    num.className = 'cw-num';
                    num.innerText = cellVal.charAt(1);
                    cell.appendChild(num);
                }
                cell.appendChild(input);
            }
            container.appendChild(cell);
        }
    }

    const btnCheck = document.getElementById('check-crossword');
    const feedback = document.getElementById('crossword-feedback');

    const newBtnCheck = btnCheck.cloneNode(true);
    btnCheck.parentNode.replaceChild(newBtnCheck, btnCheck);

    newBtnCheck.addEventListener('click', () => {
        const inputs = document.querySelectorAll('.cw-input');
        let allCorrect = true;
        
        inputs.forEach(input => {
            if (input.value.toUpperCase() !== input.dataset.expected) {
                allCorrect = false;
                input.style.backgroundColor = '#ff7675'; 
            } else {
                input.style.backgroundColor = '#55efc4'; 
            }
        });

        if (allCorrect && inputs.length > 0) {
            feedback.innerHTML = "<strong>¡Crucigrama perfecto! 📝</strong>";
            confettiEffect();
        } else {
            feedback.innerText = "Revisá las casillas en rojo.";
        }
    });
}

// --- EFECTOS ---
function confettiEffect() {
    if (typeof confetti === "function") {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
}

// --- LIGHTBOX ---
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-lightbox');
    const images = document.querySelectorAll('.masonry-grid img');

    if(lightbox && closeBtn) {
        images.forEach(img => {
            img.addEventListener('click', () => {
                lightbox.classList.add('active');
                lightboxImg.src = img.src;
            });
        });

        closeBtn.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target !== lightboxImg) {
                lightbox.classList.remove('active');
            }
        });
    }
}