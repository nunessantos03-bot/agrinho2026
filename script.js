const boardSize = 15;
let playerPos = 0;
let stats = { producao: 10, sustentabilidade: 10 };

const events = [
    { title: "Plantio Direto", text: "Você adotou o plantio direto, conservando o solo.", modProd: 2, modSust: 5 },
    { title: "Uso de Agrotóxicos", text: "Uso excessivo de defensivos sem controle.", modProd: 5, modSust: -5 },
    { title: "Energia Solar", text: "Instalou painéis solares na fazenda.", modProd: 0, modSust: 8 },
    { title: "APP Protegida", text: "Você preservou as Áreas de Preservação Permanente.", modProd: -2, modSust: 10 }
];

// Inicializar Tabuleiro
const boardEl = document.getElementById('board');
for (let i = 0; i < boardSize; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.id = `cell-${i}`;
    cell.innerText = i === 0 ? "Início" : i === boardSize - 1 ? "Fim" : i;
    boardEl.appendChild(cell);
}

function updateUI() {
    document.getElementById('prod-val').innerText = stats.producao;
    document.getElementById('sust-val').innerText = stats.sustentabilidade;
    document.querySelectorAll('.player').forEach(p => p.remove());
    
    const currentCell = document.getElementById(`cell-${playerPos}`);
    const playerToken = document.createElement('div');
    playerToken.className = 'player';
    currentCell.appendChild(playerToken);
}

function rollDice() {
    const move = Math.floor(Math.random() * 3) + 1;
    playerPos += move;

    if (playerPos >= boardSize - 1) {
        playerPos = boardSize - 1;
        checkWin();
    } else {
        triggerEvent();
    }
    updateUI();
}

function triggerEvent() {
    const ev = events[Math.floor(Math.random() * events.length)];
    const modal = document.getElementById('modal');
    document.getElementById('modal-title').innerText = ev.title;
    document.getElementById('modal-text').innerText = ev.text;
    
    const btn = document.createElement('button');
    btn.innerText = "Ok";
    btn.onclick = () => {
        stats.producao += ev.modProd;
        stats.sustentabilidade += ev.modSust;
        modal.classList.add('hidden');
        updateUI();
    };
    
    document.getElementById('options').innerHTML = '';
    document.getElementById('options').appendChild(btn);
    modal.classList.remove('hidden');
}

function checkWin() {
    let msg = "";
    if (stats.sustentabilidade > 15 && stats.producao > 10) {
        msg = "Parabéns! Você alcançou o Equilíbrio Sustentável!";
    } else {
        msg = "Fim da jornada. Tente equilibrar melhor a produção e o ambiente na próxima!";
    }
    document.getElementById('message').innerText = msg;
    document.getElementById('dice-btn').disabled = true;
}

updateUI();
