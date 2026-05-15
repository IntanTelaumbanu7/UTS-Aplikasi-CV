/**
 * CV Intan Telaumbanua
 * Data CV dimuat dari GitHub JSON dan localStorage
 */

const CV_JSON_URL =
    "https://raw.githubusercontent.com/IntanTelaumbanu7/NAMA-REPO/main/cv-data.json";

/** Local storage key */
const CV_LOCAL_STORAGE_KEY = "cv_intan_telaumbanua";

/** Section CV */
const CV_SECTION_KEYS = [
    "ringkasan",
    "keterampilan",
    "pengalaman",
    "pendidikan",
    "kontak",
];

let appCvData = null;

function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

function appendText(parent, text) {
    parent.appendChild(document.createTextNode(text));
}

/* =========================
   ADDRESS / KONTAK
========================= */
function renderAddress(container, person) {
    container.replaceChildren();

    container.innerHTML = `
        <p><i class="fas fa-envelope"></i> 
        <a href="mailto:${person.email}">${person.email}</a></p>

        <p><i class="fas fa-phone"></i> 
        <a href="tel:${person.phoneE164}">${person.phoneDisplay}</a></p>

        <p><i class="fab fa-github"></i> 
        <a href="${person.website}" target="_blank">GitHub Saya</a></p>

        <p><i class="fas fa-map-marker-alt"></i> ${person.address}</p>
    `;
}

/* =========================
   NAV
========================= */
function renderNav(navUl, items) {
    navUl.replaceChildren();

    items.forEach(item => {
        const li = document.createElement("li");
        li.className = "nav-item";

        const a = document.createElement("a");
        a.className = "nav-link";
        a.href = "#" + item.hash;
        a.textContent = item.label;

        li.appendChild(a);
        navUl.appendChild(li);
    });
}

/* =========================
   SKILL
========================= */
function renderSkills(dl, data) {
    dl.replaceChildren();

    data.items.forEach(item => {
        const dt = document.createElement("dt");
        dt.textContent = item.judul;

        const dd = document.createElement("dd");
        dd.textContent = item.deskripsi;

        dl.appendChild(dt);
        dl.appendChild(dd);
    });
}

/* =========================
   EXPERIENCE
========================= */
function renderExperience(container, data) {
    container.replaceChildren();

    data.items.forEach(item => {
        const art = document.createElement("article");

        art.innerHTML = `
            <h3>${item.judul}</h3>
            <p>${item.mulai.label} - ${item.selesai.label}</p>
        `;

        const ul = document.createElement("ul");

        item.poin.forEach(p => {
            const li = document.createElement("li");
            li.textContent = p;
            ul.appendChild(li);
        });

        art.appendChild(ul);
        container.appendChild(art);
    });
}

/* =========================
   EDUCATION (SUDAH DIUBAH SESUAI PERMINTAAN)
========================= */
function renderEducation(tbody, captionEl, data) {
    captionEl.textContent = data.caption;
    tbody.replaceChildren();

    data.rows.forEach(row => {
        const tr = document.createElement("tr");

        const td1 = document.createElement("td");
        td1.textContent = row.jenjang;

        const td2 = document.createElement("td");
        td2.textContent = row.institusi;

        const td3 = document.createElement("td");
        td3.textContent = row.program;

        const td4 = document.createElement("td");

        // khusus kamu: SMA 2019–2022, Kuliah 2023–sekarang
        if (row.jenjang === "SMA") {
            td4.textContent = "2019 - 2022";
        } else if (row.jenjang === "S1") {
            td4.textContent = "2023 - Sekarang";
        } else {
            td4.textContent = "-";
        }

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tr.appendChild(td4);

        tbody.appendChild(tr);
    });
}

/* =========================
   RENDER CV UTAMA
========================= */
function renderCv(data) {

    document.title = data.documentTitle;

    const p = data.person;

    setText("cv-name", p.name);
    setText("cv-role", p.role);
    setText("cv-location", p.location);

    renderAddress(document.getElementById("cv-address"), p);

    renderNav(document.getElementById("cv-nav-list"), data.navItems);

    setText("judul-ringkasan", data.ringkasan.heading);
    setText("cv-ringkasan-text", data.ringkasan.text);

    setText("judul-keterampilan", data.keterampilan.heading);
    renderSkills(document.getElementById("cv-skills"), data.keterampilan);

    setText("judul-pengalaman", data.pengalaman.heading);
    renderExperience(document.getElementById("cv-experience"), data.pengalaman);

    setText("judul-pendidikan", data.pendidikan.heading);
    renderEducation(
        document.getElementById("cv-education-body"),
        document.getElementById("cv-education-caption"),
        data.pendidikan
    );

    setText("judul-kontak", data.kontak.heading);
}

/* =========================
   INIT
========================= */
async function initCv() {
    try {
        const res = await fetch(CV_JSON_URL);
        const data = await res.json();

        appCvData = data;
        renderCv(appCvData);

    } catch (e) {
        console.error(e);
        alert("Gagal memuat CV dari GitHub");
    }
}

document.addEventListener("DOMContentLoaded", initCv);