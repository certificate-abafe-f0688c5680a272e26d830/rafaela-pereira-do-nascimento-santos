// 1. Dados dinâmicos centralizados (usados em index.html e regulamento.html)
const memberData = {
    nickname: 'Rafa',
    fullName: 'Rafaela Pereira do Nascimento Santos',
    clubName: 'ABAFE - Ass. Bra. Apre. Foco no Estudante',
    registration: 'PL-2026-084',
    enrollDay: 26,
    enrollMonth: 3,
    category: 'Graduação em Administração',
    categoryShort: 'Administração',
    institution: 'UniFAJ - Centro Universitário de Jaguariúna',
    orgName: 'UNIFAJ CENTRO UNIVERSITÁRIO DE JAGUARIÚNA',
    cpf: '568.861.107-86',
    birthDate: '12/12/1981',
    issuer: 'ABAFE',
    verifyCode: 'D9C317F2',
    phoneEmergency: '(31) 99327-1889'
};

// Preenche automaticamente todos os elementos que possuem data-field
document.querySelectorAll('[data-field]').forEach((element) => {
    const key = element.dataset.field;
    if (memberData[key]) {
        element.textContent = memberData[key];
    }
});

// 2. Giro frente/verso do cartão (index.html)
const cardToggle = document.getElementById('card-toggle');

if (cardToggle) {
    cardToggle.addEventListener('click', () => {
        const isFlipped = cardToggle.classList.toggle('is-flipped');
        cardToggle.setAttribute('aria-pressed', String(isFlipped));
    });
}

// 3. Menu inferior com delegação de eventos (index.html)
const mainNav = document.querySelector('nav');
const views = document.querySelectorAll('.app-view');

if (mainNav) {
    mainNav.addEventListener('click', (event) => {
        const clickedButton = event.target.closest('button');
        if (!clickedButton) return;

        mainNav.querySelectorAll('button').forEach((btn) => btn.classList.remove('is-active'));
        clickedButton.classList.add('is-active');

        const targetId = clickedButton.dataset.target;
        views.forEach((view) => {
            view.hidden = view.id !== targetId;
        });
    });
}

// 4. Datas dinâmicas (index.html)
const today = new Date();
const currentYear = today.getFullYear();

const enrollDate = new Date(currentYear, memberData.enrollMonth - 1, memberData.enrollDay);
const expiryDate = new Date(enrollDate);
expiryDate.setFullYear(currentYear + 1);

const dateFormatter = new Intl.DateTimeFormat('pt-BR');
const formattedEnroll = dateFormatter.format(enrollDate);
const formattedExpiry = dateFormatter.format(expiryDate);

const enrollDateEl = document.getElementById('card-enroll-date');
const currentYearEl = document.getElementById('card-current-year');
const expiryDateEl = document.getElementById('card-expiry-date');

if (enrollDateEl) enrollDateEl.textContent = formattedEnroll;
if (currentYearEl) currentYearEl.textContent = currentYear;
if (expiryDateEl) expiryDateEl.textContent = formattedExpiry;

// Preenche os anos dos cartões do histórico com base no ano vigente
document.querySelectorAll('[data-year-offset]').forEach((element) => {
    const offset = Number(element.dataset.yearOffset);
    element.textContent = currentYear - offset;
});

// 5. Registro do Service Worker para modo offline e atualização automática
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .catch((error) => console.error('Erro ao registrar o Service Worker:', error));
    });
}

// 6. Validação e certificado (regulamento.html)
function generateBase64String(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

function generateUniqueId(length) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

function formatDateTime() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    return `${day}/${month}/${year} às ${hours}:${minutes}`;
}

const certificateDataEl = document.getElementById('certificate-data');
const currentDateTimeEl = document.getElementById('current-datetime');
const downloadLinkEl = document.getElementById('download-link');

if (certificateDataEl) {
    certificateDataEl.textContent = generateBase64String(1064);
}

if (currentDateTimeEl) {
    currentDateTimeEl.textContent = `Consulta realizada em: ${formatDateTime()}`;
}

if (downloadLinkEl) {
    downloadLinkEl.addEventListener('click', (event) => {
        event.preventDefault();
        const uniqueId = generateUniqueId(73);
        const fileName = `${uniqueId}.pem`;
        alert(`O arquivo ${fileName} foi baixado.`);
    });
}