/* The app's starting point. For now it only shows a placeholder page (Phase 1);
 * the real screens come in Phase 5. */
import { formatKr } from "./engine/money.js";

const lang = (navigator.language || "da").toLowerCase().startsWith("da") ? "da" : "en";
const TEXT = {
  da: { lead: "Under opbygning.", demo: "Eksempel på et beløb:" },
  en: { lead: "Under construction.", demo: "Example amount:" }
};

document.documentElement.lang = lang;
document.getElementById("lead").textContent = TEXT[lang].lead;
document.getElementById("demoLabel").textContent = TEXT[lang].demo;
document.getElementById("demo").textContent = formatKr(2460927, lang);
