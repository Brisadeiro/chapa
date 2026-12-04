const express = require('express');
const app = express();
const PORT = 3000;

// Permite ler dados enviados por formulários HTML (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

const MIN = 1;
const MAX = 100;

// Gera o número aleatório APENAS UMA VEZ quando o servidor inicia
let numeroSecreto = sortearNumero(MIN, MAX);
let tentativas = 0;

function sortearNumero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function renderizarPagina({ palpite = null, mensagem = '', acertou = false }) {
  const feedbackHtml = mensagem
    ? `
      <div class="feedback ${acertou ? 'sucesso' : 'dica'}">
        ${palpite !== null ? `<p><strong>Seu palpite:</strong> ${palpite}</p>` : ''}
        <p>${mensagem}</p>
        <p class="meta">Tentativas: ${tentativas}</p>
      </div>
    `
    : '';

  const acaoFormulario = acertou
    ? `<button type="submit" name="reiniciar" value="1">Jogar novamente</button>`
    : `
      <label for="palpite">Digite um número entre ${MIN} e ${MAX}:</label>
      <input type="number" id="palpite" name="palpite" min="${MIN}" max="${MAX}" required autofocus />
      <button type="submit">Enviar palpite</button>
    `;

  return `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Adivinhe o Número</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 480px;
          margin: 60px auto;
          padding: 24px;
          background: #f4f6f8;
          color: #222;
        }
        .card {
          background: #fff;
          padding: 24px;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }
        input, button {
          padding: 10px 14px;
          font-size: 16px;
          margin-top: 8px;
        }
        input {
          width: 120px;
          margin-right: 8px;
        }
        button {
          cursor: pointer;
          background: #2563eb;
          color: #fff;
          border: none;
          border-radius: 4px;
        }
        button:hover {
          background: #1d4ed8;
        }
        .feedback {
          margin-top: 20px;
          padding: 14px;
          border-radius: 6px;
        }
        .dica {
          background: #eff6ff;
          border-left: 4px solid #2563eb;
        }
        .sucesso {
          background: #ecfdf5;
          border-left: 4px solid #059669;
        }
        .meta {
          font-size: 14px;
          color: #555;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Adivinhe o Número</h1>
        <p>Pensei em um número entre <strong>${MIN}</strong> e <strong>${MAX}</strong>. Tente acertar!</p>

        <form method="POST" action="/">
          ${acaoFormulario}
        </form>

        ${feedbackHtml}
      </div>
    </body>
    </html>
  `;
}

// Exibe o formulário inicial
app.get('/', (req, res) => {
  res.send(renderizarPagina({}));
});

// Recebe o palpite (ou solicitação de novo jogo) e responde na mesma página
app.post('/', (req, res) => {
  if (req.body.reiniciar) {
    numeroSecreto = sortearNumero(MIN, MAX);
    tentativas = 0;
    return res.send(
      renderizarPagina({
        mensagem: 'Novo número sorteado! Faça seu primeiro palpite.'
      })
    );
  }

  const palpite = Number(req.body.palpite);

  if (!Number.isInteger(palpite) || palpite < MIN || palpite > MAX) {
    return res.send(
      renderizarPagina({
        palpite: req.body.palpite,
        mensagem: `Por favor, insira um número inteiro válido entre ${MIN} e ${MAX}.`
      })
    );
  }

  tentativas += 1;

  if (palpite > numeroSecreto) {
    return res.send(
      renderizarPagina({
        palpite,
        mensagem: 'Muito alto! Tente um número menor.'
      })
    );
  }

  if (palpite < numeroSecreto) {
    return res.send(
      renderizarPagina({
        palpite,
        mensagem: 'Muito baixo! Tente um número maior.'
      })
    );
  }

  return res.send(
    renderizarPagina({
      palpite,
      mensagem: `Parabéns! Você acertou o número ${numeroSecreto}!`,
      acertou: true
    })
  );
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
})