const symbols = ['🐯', '🧧', '🍊', '🪙', '💎'];
let balance = 100;

function spin() {
    if (balance < 5) {
        document.getElementById('message').innerText = "Saldo Insuficiente!";
        return;
    }

    balance -= 5;
    updateUI();

    const r1 = symbols[Math.floor(Math.random() * symbols.length)];
    const r2 = symbols[Math.floor(Math.random() * symbols.length)];
    const r3 = symbols[Math.floor(Math.random() * symbols.length)];

    // Animação simples
    document.getElementById('reel1').innerText = r1;
    document.getElementById('reel2').innerText = r2;
    document.getElementById('reel3').innerText = r3;

    checkWin(r1, r2, r3);
}

function checkWin(r1, r2, r3) {
    let winMessage = "Tente novamente!";
    let multiplier = 1;

    if (r1 === r2 && r2 === r3) {
        // Lógica de Multiplicadores Extras
        const randomChance = Math.random();
        if (randomChance > 0.9) multiplier = 10;
        else if (randomChance > 0.7) multiplier = 5;
        else multiplier = 2;

        const prize = 50 * multiplier;
        balance += prize;
        winMessage = `COMBINOU! Ganhou R$ ${prize} (${multiplier}x)`;
    }

    document.getElementById('multiplier').innerText = `Multiplicador: ${multiplier}x`;
    document.getElementById('message').innerText = winMessage;
    updateUI();
}

function updateUI() {
    document.getElementById('balance').innerText = balance;
}
