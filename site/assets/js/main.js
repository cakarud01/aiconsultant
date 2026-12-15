const SITE_URL = "https://example.com/"; // Ganti setelah domain final ditentukan.

const input = document.querySelector("#c");
const percent = document.querySelector("#p");
const percentValue = document.querySelector("#pv");
const annualResult = document.querySelector("#r");
const monthlyResult = document.querySelector("#m");

function formatRupiah(value) {
  if (value >= 1e9) return `Rp ${(value / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} miliar`;
  if (value >= 1e6) return `Rp ${Math.round(value / 1e6).toLocaleString("id-ID")} juta`;
  return `Rp ${Math.round(value).toLocaleString("id-ID")}`;
}

function updateSimulation() {
  const monthlyCost = Number.parseInt((input.value || "").replace(/\D/g, ""), 10) || 0;
  const target = Number(percent.value);
  percentValue.textContent = target;
  annualResult.textContent = formatRupiah(monthlyCost * 12 * target / 100);
  monthlyResult.textContent = `≈ ${formatRupiah(monthlyCost * target / 100)} per bulan`;
}

input.addEventListener("input", () => {
  const digits = input.value.replace(/\D/g, "");
  input.value = digits ? Number(digits).toLocaleString("id-ID") : "";
  updateSimulation();
});
percent.addEventListener("input", updateSimulation);
updateSimulation();

const profileImage = document.querySelector(".profile-slot img");
profileImage.addEventListener("load", () => { profileImage.hidden = false; });
profileImage.addEventListener("error", () => { profileImage.hidden = true; });

fetch("/assets/data/cases.json")
  .then((response) => response.ok ? response.json() : [])
  .then((cases) => {
    if (!Array.isArray(cases) || !cases.some((item) => item && item.izin_publikasi === true)) return;
    const list = document.querySelector("#cases-list");
    cases.filter((item) => item && item.izin_publikasi === true).forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";
      const heading = document.createElement("h3");
      heading.textContent = item.industri || "Studi kasus";
      card.append(heading);
      [item.masalah, item.intervensi, item.baseline, item.hasil, item.periode].filter(Boolean).forEach((value) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = value;
        card.append(paragraph);
      });
      list.append(card);
    });
    document.querySelector("#studi-kasus").hidden = false;
  })
  .catch(() => {});

const toggle = document.querySelector(".lang-toggle");
const original = new Map();
let language = "id";

fetch("/assets/data/i18n.json").then((response) => response.json()).then((translations) => {
toggle.addEventListener("click", () => {
  language = language === "id" ? "en" : "id";
  document.documentElement.lang = language;
  toggle.textContent = language === "id" ? "EN" : "ID";
  toggle.setAttribute("aria-label", language === "id" ? "Switch to English" : "Beralih ke Bahasa Indonesia");
  Object.entries(translations).forEach(([selector, copy]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (!original.has(element)) original.set(element, element.innerHTML);
      const value = Array.isArray(copy) ? copy[index] : copy;
      if (value === undefined) return;
      if (language === "en") element.textContent = value;
      else element.innerHTML = original.get(element);
    });
  });
});
}).catch(() => {});

document.querySelector('link[rel="canonical"]').href = SITE_URL;
document.querySelector('meta[property="og:url"]').content = SITE_URL;
