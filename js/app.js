// Exibe no console quando a página carregar
console.log("App carregado com sucesso!");

// Exemplo de evento simples no formulário
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // impede o envio real do form
    alert("Login enviado!");
  });
});