const contadorEl = document.getElementById('contador');
const recordeEl = document.getElementById('recorde');
const telaEl = document.getElementById('tela');
const ledEl = document.querySelector('.power-led');

let contador = 0;

let recorde = localStorage.getItem('retroClickerRecorde') || 0;

recordeEl.innerText = String(recorde).padStart(3, '0');
atualizarTela();

document.body.addEventListener('click', () => {
    ledEl.classList.add('on');
});

function atualizarTela() {
    contadorEl.innerText = String(contador).padStart(3, '0');
    
    if (contador > recorde) {
        recorde = contador;
        recordeEl.innerText = String(recorde).padStart(3, '0');
        localStorage.setItem('retroClickerRecorde', recorde);
    }
}

function alterar(valor) {
    contador += valor;
    
    if (contador < 0) contador = 0;
    
    atualizarTela();
    flashTela();
}

function zerar() {
    contador = 0;
    atualizarTela();
    telaEl.style.opacity = '0';
    setTimeout(() => {
        telaEl.style.opacity = '1';
    }, 100);
}

function flashTela() {
    telaEl.style.backgroundColor = '#9bbc0f';
    setTimeout(() => {
        telaEl.style.backgroundColor = '#8bac0f';
    }, 50);
}

function animarTela() {
    telaEl.innerHTML = "<div style='margin:auto'>LOADING...</div>";
    setTimeout(() => {
        window.location.reload();
    }, 500);
}