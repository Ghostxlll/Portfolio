document.getElementById('formContato').addEventListener('submit', function(event) {
  event.preventDefault();

  const dados = {
    nome: event.target.nome.value,
    email: event.target.email.value,
    mensagem: event.target.mensagem.value
  };

  fetch('https://exemplo.com/api/contato', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  })
  .then(response => {
    if (response.ok) {
      alert('Mensagem enviada com sucesso!');
    } else {
      alert('Ocorreu um erro ao enviar sua mensagem.');
    }
  })
  .catch(error => {
    alert('Falha de conexão com a API.');
  });
});