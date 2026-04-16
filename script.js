// Preços
function carregarPrecos() {
    const container = document.getElementById('precos-container');
    container.innerHTML = `
        <div class="card">
            <h3>🌱 Soja</h3>
            <p><strong>R$ 118,50</strong> /sc 60kg <span style="color:#22c55e">+0.8%</span></p>
        </div>
        <div class="card">
            <h3>🌽 Milho</h3>
            <p><strong>R$ 58,90</strong> /sc 60kg <span style="color:#ef4444">-1.2%</span></p>
        </div>
        <div class="card">
            <h3>🌾 Sorgo</h3>
            <p><strong>R$ 48,30</strong> /sc 60kg <span style="color:#22c55e">+2.1%</span></p>
        </div>
    `;
}

// Calendário de Plantio
function carregarCalendario() {
    const container = document.getElementById('calendario');
    container.innerHTML = `
        <div class="card">
            <h3>Soja</h3>
            <p><strong>Outubro - Novembro</strong><br>Centro-Oeste e Sul</p>
        </div>
        <div class="card">
            <h3>Milho Safrinha</h3>
            <p><strong>Janeiro - Fevereiro</strong></p>
        </div>
        <div class="card">
            <h3>Sorgo</h3>
            <p><strong>Novembro - Dezembro</strong><br>MS, MT e GO</p>
        </div>
    `;
}

// Buscar Clima (simulado)
function buscarClima() {
    const cidade = document.getElementById('cidade').value;
    const resultado = document.getElementById('resultado-clima');
    
    resultado.innerHTML = `
        <div class="card">
            <h3>${cidade}</h3>
            <p><strong>Temperatura:</strong> 24°C</p>
            <p><strong>Umidade:</strong> 68%</p>
            <p><strong>Condição:</strong> Parcialmente nublado</p>
        </div>
    `;
}

// Conselheiro IA
function darConselho() {
    const cultura = document.getElementById('cultura-select').value;
    const resultado = document.getElementById('conselho-resultado');
    
    let texto = "";
    if (cultura === "soja") {
        texto = "Recomendação: Plante entre 15/10 e 20/11. Evite plantar após 30/11 para melhor produtividade.";
    } else if (cultura === "milho") {
        texto = "Recomendação: Milho safrinha até 20/02. Monitore pragas e umidade do solo.";
    } else {
        texto = "Recomendação: Sorgo é excelente para diversificação. Período ideal: Novembro/Dezembro.";
    }
    
    resultado.innerHTML = `<p><strong>Conselho para ${cultura.toUpperCase()}:</strong><br>${texto}</p>`;
}

// Inicialização
window.onload = () => {
    carregarPrecos();
    carregarCalendario();
};