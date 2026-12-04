(() => {
  "use strict";
  const flows = {
    internet: [
      { q: "Qual é o principal problema com sua internet hoje?", s: "Selecione o cenário que melhor define sua dor atual:", o: ["Conexão lenta", "Quedas frequentes", "Pouca segurança", "Não suporta nossa equipe"], i: ["◉", "⌁", "◈", "♟"] },
      { q: "Quantos colaboradores utilizam a internet na sua empresa?", s: "Selecione o porte da sua operação corporativa:", o: ["Até 10", "De 11 a 50", "De 51 a 200", "Mais de 200"], i: ["♟", "♟", "▦", "▦"] }
    ],
    cloud: [
      { q: "Onde estão hospedados os sistemas da sua empresa atualmente?", s: "Selecione sua infraestrutura atual:", o: ["Servidor local (On-premise)", "Hospedagem básica compartilhada", "Cloud pública básica", "Ainda não possuímos servidores"], i: ["▤", "◎", "☁", "⚠"] },
      { q: "Qual é o seu principal objetivo ao migrar para a Nuvem B2Nex?", s: "Defina a prioridade estratégica:", o: ["Redução de custos operacionais", "Escalabilidade e alta performance", "Backup automatizado e segurança", "Trabalho remoto otimizado"], i: ["◔", "↗", "▤", "⌘"] }
    ],
    security: [
      { q: "Sua empresa já sofreu tentativas recentes de invasão ou ransomware?", s: "Avalie o nível de exposição atual:", o: ["Já sofremos incidentes graves", "Temos antivírus básico apenas", "Segurança descentralizada", "Busco conformidade com LGPD"], i: ["⚠", "⬟", "♧", "◧"] },
      { q: "Qual nível de monitoramento de segurança sua empresa precisa?", s: "Escolha a proteção adequada:", o: ["Firewall de próxima geração (NGFW)", "SOC 24/7 (Centro de Operações)", "Proteção de endpoints e notebooks", "Auditoria e testes de invasão (Pentest)"], i: ["♨", "◎", "▱", "⚒"] }
    ]
  };
  const titles = { internet: "Internet Empresarial", cloud: "Cloud Computing", security: "Cibersegurança" };
  const icons = { internet: "⌁", cloud: "☁", security: "◈" };
  const footerTitles = { internet: "Internet empresarial de verdade.", cloud: "Infraestrutura em nuvem elástica.", security: "Proteção avançada de ponta a ponta." };
  const recommendations = {
    internet: ["Conexão estável e de alta performance", "Suporte especializado 24/7", "Segurança em todos os acessos"],
    cloud: ["Migração assistida e planejada", "Backup redundante em múltiplos datacenters", "Escalabilidade sob demanda"],
    security: ["Monitoramento em tempo real contra ataques", "Boas práticas de proteção e conformidade com a LGPD", "Resposta rápida a incidentes com especialistas"]
  };
  const service = document.body.dataset.service || "internet";
  let step = 0;
  const answers = [];
  const card = document.getElementById("assessment-card");
  const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  document.querySelectorAll("[data-service-link]").forEach(link => {
    if (link.dataset.serviceLink === service) {
      link.classList.add("active"); link.setAttribute("aria-current", "page");
    }
  });
  document.getElementById("footer-symbol").textContent = icons[service];
  document.getElementById("footer-title").textContent = footerTitles[service];

  function render() {
    const questions = flows[service];
    const title = titles[service];
    const progress = Math.min(step + 1, questions.length);
    if (step >= questions.length) return renderDone();
    const q = questions[step];
    const selected = answers[step];
    card.innerHTML = `
      <div class="assessment-topline">
        ${step > 0 ? '<button class="assessment-back" type="button" data-action="back">← Voltar</button>' : '<a class="assessment-back" href="index.html#servicos">← Início</a>'}
        <span class="assessment-tag"><span aria-hidden="true">${icons[service]}</span>${title}</span>
      </div>
      <div class="assessment-progress" aria-label="Etapa ${progress} de ${questions.length}"><span style="width:${progress / questions.length * 100}%"></span></div>
      <p class="assessment-step">ETAPA ${progress} DE ${questions.length}</p>
      <h1 id="assessment-title">${q.q}</h1>
      <p class="assessment-hint">${q.s}</p>
      <form id="assessment-form">
        <div class="assessment-options">${q.o.map((option, index) => `
          <label class="assessment-option ${selected === index ? 'selected' : ''}">
            <input type="radio" name="answer" value="${index}" ${selected === index ? 'checked' : ''}>
            <span class="option-symbol" aria-hidden="true">${q.i[index]}</span><span>${esc(option)}</span>
          </label>`).join("")}</div>
        <p class="assessment-feedback" id="assessment-feedback" aria-live="polite"></p>
        <div class="assessment-divider"></div>
        <button class="assessment-next" type="submit" ${selected === undefined ? 'disabled' : ''}>${step === questions.length - 1 ? 'Ver resultado' : 'Continuar'} <span aria-hidden="true">→</span></button>
      </form>`;
    card.querySelectorAll('input[name="answer"]').forEach(input => input.addEventListener("change", () => {
      answers[step] = Number(input.value);
      render();
    }));
    card.querySelector("#assessment-form").addEventListener("submit", event => {
      event.preventDefault();
      if (answers[step] === undefined) {
        const feedback = card.querySelector("#assessment-feedback");
        feedback.textContent = "Selecione uma opção para continuar.";
        return;
      }
      step += 1; render();
    });
    card.querySelector('[data-action="back"]')?.addEventListener("click", () => { step = Math.max(0, step - 1); render(); });
  }
  function renderDone() {
    const questions = flows[service];
    const chosen = questions.map((q, index) => q.o[answers[index]]);
    const headline = service === "cloud" ? "Cloud pronta para o próximo passo!" : service === "security" ? "Vamos fortalecer sua segurança!" : "Diagnóstico concluído!";
    card.innerHTML = `
      <div class="assessment-topline"><button class="assessment-back" type="button" data-action="back">← Voltar</button><span class="assessment-tag"><span>${icons[service]}</span>${titles[service]}</span></div>
      <div class="assessment-complete"><div class="assessment-check" aria-hidden="true">✓</div><h1>${headline}</h1><p class="assessment-hint">Com base nas suas respostas, estas são as prioridades para conversar com a equipe B2Nex.</p></div>
      <div class="assessment-summary"><strong>RESUMO DAS SUAS RESPOSTAS</strong>${chosen.map((answer, index) => `<p><span>${index + 1}.</span> ${esc(answer)}</p>`).join("")}</div>
      <div class="assessment-summary assessment-needs"><strong>SUA EMPRESA PODE SE BENEFICIAR DE:</strong>${recommendations[service].map(item => `<p><span>✓</span> ${esc(item)}</p>`).join("")}</div>
      <div class="assessment-divider"></div>
      <a class="assessment-next assessment-contact" href="index.html#contato">Falar com a B2Nex <span aria-hidden="true">→</span></a>
      <button class="assessment-restart" type="button" data-action="restart">Refazer diagnóstico</button>`;
    card.querySelector('[data-action="back"]').addEventListener("click", () => { step = questions.length - 1; render(); });
    card.querySelector('[data-action="restart"]').addEventListener("click", () => { step = 0; answers.length = 0; render(); });
  }
  render();
})();
