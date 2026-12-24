// js/app.js
import { APP_DATA } from "./data.js";

// Referencias a elementos del DOM
const overlay = document.getElementById("letter-overlay");
const letterBadge = document.getElementById("letter-badge");
const letterTitle = document.getElementById("letter-title");
const letterDate = document.getElementById("letter-date");
const letterBody = document.getElementById("letter-body");
const closeLetterBtn = document.getElementById("close-letter-btn");

const dailyText = document.getElementById("daily-text");
const dailyDate = document.getElementById("daily-date");
const mailboxGrid = document.getElementById("mailbox-grid");
const galleryGrid = document.getElementById("gallery-grid");

// Abrir una carta específica en el modal
function openLetter(letter) {
    letterBadge.textContent = letter.seasonBadge || "Carta guardada";
    letterTitle.textContent = letter.title;
    letterDate.textContent = letter.date;
    letterBody.textContent = letter.body;
    overlay.classList.add("is-open");

    // Registrar en el navegador que esta carta ya fue vista (Buzón)
    localStorage.setItem(`letter_read_${letter.id}`, "true");
}

function closeLetter() {
    overlay.classList.remove("is-open");
}

// Renderizar el mensaje diario
function renderDailyMessage() {
    dailyDate.textContent = APP_DATA.dailyMessage.date;
    dailyText.textContent = `"${APP_DATA.dailyMessage.text}"`;
}

// Renderizar el buzón de cartas
function renderMailbox() {
    mailboxGrid.innerHTML = "";

    APP_DATA.letters.forEach((letter) => {
        const card = document.createElement("article");
        card.className = "mailbox-item";
        card.innerHTML = `
            <h3>${letter.title}</h3>
            <span>${letter.date}</span>
        `;
        card.addEventListener("click", () => openLetter(letter));
        mailboxGrid.appendChild(card);
    });
}

// Renderizar la galería de fotos y videos
function renderGallery() {
    galleryGrid.innerHTML = "";

    if (APP_DATA.gallery.length === 0) {
        galleryGrid.innerHTML = `
            <p style="color: var(--green-material); grid-column: 1 / -1;">
                Aquí aparecerán tus fotos y videos en cuanto los agregues en la carpeta <code>/assets</code> y los registres en <code>js/data.js</code>.
            </p>
        `;
        return;
    }

    APP_DATA.gallery.forEach((item) => {
        const figure = document.createElement("figure");
        figure.className = "gallery-card";

        if (item.type === "video") {
            figure.innerHTML = `
                <video src="${item.src}" controls preload="metadata"></video>
                <figcaption>${item.caption}</figcaption>
            `;
        } else {
            figure.innerHTML = `
                <img src="${item.src}" alt="${item.caption}" loading="lazy">
                <figcaption>${item.caption}</figcaption>
            `;
        }
        galleryGrid.appendChild(figure);
    });
}

// Eventos
closeLetterBtn.addEventListener("click", closeLetter);
overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeLetter();
});

// Inicialización al cargar la página
function init() {
    renderDailyMessage();
    renderMailbox();
    renderGallery();

    // Desplegar automáticamente la carta destacada (Navidad) al abrir
    const featured = APP_DATA.letters.find((l) => l.isFeatured);
    if (featured) {
        setTimeout(() => openLetter(featured), 350);
    }
}

init();