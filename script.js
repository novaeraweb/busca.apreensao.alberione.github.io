// Landing page: Auxílio com Busca e Apreensão
// WhatsApp configurado: (14) 99797-3823
// Telefone fixo: (14) 3361-0024

document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
  link.addEventListener("click", () => {
    console.log("Clique no WhatsApp:", link.href);
  });
});
