/* ===== CONFIGURAÇÃO: troque estes dois valores ===== */
// Número com código do país e DDD, só dígitos. Exemplo: 5511999999999
const WHATSAPP_NUMERO = "5511982809129";
const WHATSAPP_MENSAGEM = "Olá! Vi o site da RR Construção Civil Engenharia & Arquitetura e gostaria de conversar sobre um projeto.";

/* ===== 1. Links do WhatsApp ===== */
const linkWhatsApp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;
document.querySelectorAll("[data-whatsapp]").forEach((a) => {
  a.href = linkWhatsApp;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});

/* ===== 2. Menu do celular ===== */
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.getElementById("menu");

function fecharMenu() {
  menu.classList.remove("aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
}
botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(aberto));
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fecharMenu));

/* ===== 3. Comparador antes e depois ===== */
const comparador = document.getElementById("comparador");
const controle = comparador.querySelector("input");
controle.addEventListener("input", () => {
  comparador.style.setProperty("--pos", controle.value + "%");
});

/* ===== 4. Galeria com ampliação ===== */
const lightbox = document.getElementById("lightbox");
const lightboxConteudo = document.getElementById("lightbox-conteudo");

function fecharLightbox() {
  lightbox.hidden = true;
  lightboxConteudo.innerHTML = "";
}
document.querySelectorAll(".galeria__item").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxConteudo.innerHTML = "";
    const img = item.querySelector("img");
    if (img) {
      const copia = img.cloneNode();
      copia.removeAttribute("loading");
      copia.src = img.dataset.grande || img.src;
      lightboxConteudo.appendChild(copia);
    } else {
      const quadro = document.createElement("div");
      quadro.className = "marcador";
      quadro.textContent = item.textContent;
      lightboxConteudo.appendChild(quadro);
    }
    lightbox.hidden = false;
  });
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.classList.contains("lightbox__fechar")) fecharLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharLightbox();
});

/* ===== 5. Ano no rodapé ===== */
document.getElementById("ano").textContent = new Date().getFullYear();
