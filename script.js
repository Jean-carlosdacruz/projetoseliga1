(function() {
  // Elementos
  const tempValueEl = document.getElementById('tempValue');
  const tempFillEl = document.getElementById('tempFill');
  const impactBtn = document.getElementById('impactBtn');
  const feedbackEl = document.getElementById('feedbackMsg');

  // Estado inicial
  let currentTemp = 1.2;        // °C acima do pré-industrial
  const maxTemp = 2.0;          // limite visual do medidor
  let clickCount = 0;

  // Atualiza a interface com base na temperatura
  function updateMeter(temp) {
    // Limita entre 0.8 e 2.0 (para não ficar estranho visualmente)
    let displayTemp = Math.min(temp, maxTemp);
    displayTemp = Math.max(displayTemp, 0.8);

    // Percentual: mapeia de 0.8 a 2.0 para 20% a 100% (mais intuitivo)
    const minTemp = 0.8;
    const percent = ((displayTemp - minTemp) / (maxTemp - minTemp)) * 100;
    // Garante que não ultrapasse limites
    const widthPercent = Math.min(100, Math.max(20, percent));

    // Atualiza texto e barra
    tempValueEl.textContent = `+${displayTemp.toFixed(1)}°C`;
    tempFillEl.style.width = widthPercent + '%';

    // Muda cor conforme temperatura (mais quente -> mais escuro/vermelho)
    if (displayTemp >= 1.8) {
      tempFillEl.style.background = 'linear-gradient(90deg, #b71c1c, #7f0000)';
      tempValueEl.style.backgroundColor = '#fff0f0';
      tempValueEl.style.color = '#b71c1c';
    } else if (displayTemp >= 1.5) {
      tempFillEl.style.background = 'linear-gradient(90deg, #d32f2f, #b71c1c)';
      tempValueEl.style.backgroundColor = '#ffffff';
      tempValueEl.style.color = '#b71c1c';
    } else {
      tempFillEl.style.background = 'linear-gradient(90deg, #ff6b6b, #d32f2f)';
      tempValueEl.style.backgroundColor = '#ffffff';
      tempValueEl.style.color = '#b71c1c';
    }
  }

  // Função para atualizar feedback
  function updateFeedback(temp, clicks) {
    if (temp >= 2.0) {
      feedbackEl.textContent = '⚠️ Limite crítico! Ação imediata necessária.';
    } else if (temp >= 1.7) {
      feedbackEl.textContent = '🔥 Aquecimento acelerado. Reduza emissões já!';
    } else if (temp >= 1.5) {
      feedbackEl.textContent = '🌡️ Alerta vermelho: caminho perigoso.';
    } else if (temp >= 1.2) {
      feedbackEl.textContent = '📈 Ainda dá tempo, mas a janela está fechando.';
    } else {
      feedbackEl.textContent = '🌱 Cada fração de grau importa. Aja agora.';
    }

    // Dica extra baseada em cliques
    if (clicks > 0) {
      feedbackEl.textContent += ` (${clicks} simulações)`;
    }
  }

  // Manipula clique do botão
  impactBtn.addEventListener('click', function() {
    clickCount++;
    
    // A cada clique, a temperatura sobe 0.1°C (até 2.2 para exibir limite)
    let newTemp = currentTemp + 0.1;
    
    // Se passar de 2.2, reinicia para 1.2 (para não ficar eternamente subindo)
    if (newTemp > 2.2) {
      newTemp = 1.2;
      clickCount = 0; // reseta contador de cliques para feedback limpo
      feedbackEl.textContent = 'Reiniciando simulação... Mas o planeta não reinicia.';
    }
    
    currentTemp = newTemp;

    // Atualiza medidor e feedback
    updateMeter(currentTemp);
    updateFeedback(currentTemp, clickCount);

    // Efeito extra: piscar a borda do card para chamar atenção
    const card = document.querySelector('.card');
    card.style.transition = 'border 0.1s';
    card.style.borderColor = '#ff0000';
    setTimeout(() => {
      card.style.borderColor = '#d32f2f';
    }, 150);
  });

  // Inicializa
  updateMeter(currentTemp);
  updateFeedback(currentTemp, 0);

  // Opcional: pequena animação de entrada para a barra
  setTimeout(() => {
    tempFillEl.style.transition = 'width 0.4s ease';
  }, 100);
})();