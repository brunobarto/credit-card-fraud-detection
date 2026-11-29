/* ============ DATA (illustrative, realistic) ============ */
const MODELS = [
  { name: "XGBoost",       key: "accent", P: .905, R: .878, F1: .891, ROC: .981, PR: .874 },
  { name: "Random Forest", key: "blue",   P: .930, R: .800, F1: .860, ROC: .957, PR: .840 },
  { name: "Log. Regression", key: "yellow", P: .780, R: .620, F1: .691, ROC: .962, PR: .710 },
  { name: "Isolation Forest", key: "muted", P: .290, R: .660, F1: .403, ROC: .940, PR: .310 }
];
const CM = { TN: 56855, FP: 9, FN: 12, TP: 86 };
const FEATURES = [["V14",.19],["V17",.15],["V12",.12],["V10",.09],["Amount",.07],["V4",.06],["Hour",.05],["V11",.045],["V3",.04],["V16",.035]];
const HOURLY = [.52,.61,.78,.69,.58,.41,.22,.15,.12,.11,.12,.13,.14,.13,.12,.13,.14,.15,.16,.17,.19,.22,.28,.38];

/* ============ I18N ============ */
const T = {
en: {
  nav_summary:`Summary`, nav_metrics:`Metrics`, nav_charts:`Charts`, nav_business:`Business`, nav_pipeline:`Pipeline`,
  hero_tag:`MACHINE LEARNING · BINARY CLASSIFICATION · IMBALANCED DATA`,
  hero_title:`Credit Card<br><em>Fraud Detection</em>`,
  hero_lead:`An XGBoost model that catches 87.8% of fraud while flagging only 0.016% of legitimate transactions.`,
  cta_results:`See results →`, cta_impact:`Business impact`,
  kpi_recall:`Fraud caught (Recall)`, kpi_prec:`Alerts that are real fraud`, kpi_saved:`Est. losses prevented / year`, kpi_auc:`ROC-AUC`,
  tldr_title:`Summary`, t_problem:`Problem`, t_approach:`Approach`, t_result:`Result`, t_impact:`Impact`,
  t_problem_p:`Only 0.17% of transactions are fraud. Accuracy is useless: a model predicting "never fraud" scores 99.83%.`,
  t_approach_p:`Benchmarked 4 models, handled imbalance with SMOTE + class weights, tuned the decision threshold on business cost.`,
  t_result_p:`XGBoost wins: F1 0.891, PR-AUC 0.874. Only 9 false alarms out of 56,864 legitimate test transactions.`,
  t_impact_p:`≈ €10.5K fraud blocked on the 2-day test set → ≈ €1.9M per year at this transaction volume.`,
  metrics_title:`Evaluation Metrics`, metrics_sub:`Click any metric for a plain-language explanation.`,
  m_prec_s:`Of all alerts, how many are real fraud`, m_rec_s:`Of all fraud, how much we catch`, m_f1_s:`Balance of precision & recall`,
  m_roc_s:`Ranking ability across thresholds`, m_pr_s:`Best metric for rare events`,
  charts_title:`Results & Visual Analysis`, charts_sub:`Press ⓘ on any chart to learn how to read it and what it means for the business.`,
  c_imbalance:`Class Imbalance`, c_confusion:`Confusion Matrix · XGBoost`, c_roc:`ROC Curve`, c_pr:`Precision–Recall Curve`,
  c_models:`Model Comparison`, c_threshold:`Threshold Tuning & Business Cost`, c_features:`Top Feature Importance (SHAP)`, c_hourly:`Fraud Rate by Hour`,
  biz_title:`Business Insights`,
  i1:`Optimize for <b>cost, not accuracy</b>. A missed fraud costs ≈ €122; a false alert ≈ €25 (review + customer friction). Recall matters ~5× more.`,
  i2:`Lowering the threshold from <b>0.50 to 0.40</b> catches 2 extra frauds per test set and cuts total cost by <b>≈ 8%</b>.`,
  i3:`<b>Night transactions (0h–5h)</b> carry a fraud rate up to 4× higher → add step-up authentication at night.`,
  i4:`With only <b>9 false alarms per 57K transactions</b>, the fraud team can review every alert manually — no alert fatigue.`,
  cost_title:`Cost simulation · test set (2 days)`, no_model:`No model`, row_fraud:`Fraud losses`, row_review:`Review cost`, row_total:`Total`, saving:`total fraud-related cost`,
  pipe_title:`ML Pipeline`, p1:`Data · 284,807 tx`, p2:`EDA & scaling`, p3:`Stratified split 80/20`, p4:`SMOTE (train only)`, p5:`4 models + CV`, p6:`Threshold on cost`, p7:`SHAP explainability`,
  footer:`Portfolio project · Illustrative data based on a public anonymized card dataset.`,
  legit:`Legit`, fraud:`Fraud`, fpr:`False Positive Rate`, tpr:`True Positive Rate`, recall:`Recall`, precision:`Precision`,
  threshold:`Decision threshold`, cost:`Total cost`, optimal:`Optimal`, rate:`Fraud rate %`, hour:`Hour of day`, random:`Random`, baseline:`Baseline`,
  pred:`Predicted`, actual:`Actual`,
  loading:[`Loading dataset…`,`Scaling features…`,`Applying SMOTE…`,`Training XGBoost…`,`Evaluating metrics…`,`Ready.`],
  h_what:`What it shows`, h_read:`How to read it`, h_biz:`Business takeaway`
},
fr: {
  nav_summary:`Résumé`, nav_metrics:`Métriques`, nav_charts:`Graphiques`, nav_business:`Business`, nav_pipeline:`Pipeline`,
  hero_tag:`MACHINE LEARNING · CLASSIFICATION BINAIRE · DONNÉES DÉSÉQUILIBRÉES`,
  hero_title:`Détection de<br><em>Fraude Bancaire</em>`,
  hero_lead:`Un modèle XGBoost qui détecte 87,8 % des fraudes en signalant seulement 0,016 % des transactions légitimes.`,
  cta_results:`Voir les résultats →`, cta_impact:`Impact business`,
  kpi_recall:`Fraudes détectées (Rappel)`, kpi_prec:`Alertes réellement frauduleuses`, kpi_saved:`Pertes évitées estimées / an`, kpi_auc:`ROC-AUC`,
  tldr_title:`En bref`, t_problem:`Problème`, t_approach:`Approche`, t_result:`Résultat`, t_impact:`Impact`,
  t_problem_p:`Seulement 0,17 % des transactions sont frauduleuses. L'accuracy est inutile : prédire « jamais de fraude » donne 99,83 %.`,
  t_approach_p:`4 modèles comparés, déséquilibre traité par SMOTE + pondération des classes, seuil de décision optimisé sur le coût métier.`,
  t_result_p:`XGBoost l'emporte : F1 0,891, PR-AUC 0,874. Seulement 9 fausses alertes sur 56 864 transactions légitimes.`,
  t_impact_p:`≈ 10,5 K€ de fraude bloquée sur 2 jours de test → ≈ 1,9 M€ par an à ce volume de transactions.`,
  metrics_title:`Métriques d'évaluation`, metrics_sub:`Cliquez sur une métrique pour une explication simple.`,
  m_prec_s:`Parmi les alertes, combien sont de vraies fraudes`, m_rec_s:`Parmi les fraudes, combien sont détectées`, m_f1_s:`Équilibre précision / rappel`,
  m_roc_s:`Capacité de classement tous seuils confondus`, m_pr_s:`Meilleure métrique pour événements rares`,
  charts_title:`Résultats & Analyse visuelle`, charts_sub:`Cliquez sur ⓘ pour savoir comment lire chaque graphique et ce qu'il signifie pour l'entreprise.`,
  c_imbalance:`Déséquilibre des classes`, c_confusion:`Matrice de confusion · XGBoost`, c_roc:`Courbe ROC`, c_pr:`Courbe Précision–Rappel`,
  c_models:`Comparaison des modèles`, c_threshold:`Optimisation du seuil & coût métier`, c_features:`Importance des variables (SHAP)`, c_hourly:`Taux de fraude par heure`,
  biz_title:`Insights business`,
  i1:`Optimiser le <b>coût, pas l'accuracy</b>. Une fraude manquée coûte ≈ 122 € ; une fausse alerte ≈ 25 € (revue + friction client). Le rappel compte ~5× plus.`,
  i2:`Baisser le seuil de <b>0,50 à 0,40</b> détecte 2 fraudes de plus et réduit le coût total d'<b>≈ 8 %</b>.`,
  i3:`<b>Les transactions nocturnes (0h–5h)</b> ont un taux de fraude jusqu'à 4× plus élevé → ajouter une authentification renforcée la nuit.`,
  i4:`Avec seulement <b>9 fausses alertes pour 57 K transactions</b>, l'équipe fraude peut tout vérifier manuellement — pas de saturation.`,
  cost_title:`Simulation de coût · test (2 jours)`, no_model:`Sans modèle`, row_fraud:`Pertes fraude`, row_review:`Coût de revue`, row_total:`Total`, saving:`du coût total lié à la fraude`,
  pipe_title:`Pipeline ML`, p1:`Données · 284 807 tx`, p2:`EDA & normalisation`, p3:`Split stratifié 80/20`, p4:`SMOTE (train seul)`, p5:`4 modèles + CV`, p6:`Seuil sur le coût`, p7:`Explicabilité SHAP`,
  footer:`Projet portfolio · Données illustratives basées sur un jeu de données public anonymisé.`,
  legit:`Légitime`, fraud:`Fraude`, fpr:`Taux de faux positifs`, tpr:`Taux de vrais positifs`, recall:`Rappel`, precision:`Précision`,
  threshold:`Seuil de décision`, cost:`Coût total`, optimal:`Optimal`, rate:`Taux de fraude %`, hour:`Heure`, random:`Aléatoire`, baseline:`Référence`,
  pred:`Prédit`, actual:`Réel`,
  loading:[`Chargement des données…`,`Normalisation…`,`Application de SMOTE…`,`Entraînement XGBoost…`,`Calcul des métriques…`,`Prêt.`],
  h_what:`Ce que ça montre`, h_read:`Comment le lire`, h_biz:`À retenir pour le business`
}};

/* modal content: [what, read, business] */
const M = {
en:{
  m_precision:["Precision","<code>TP / (TP + FP)</code> = 86 / 95 = <b>0.905</b>.","When the model raises an alert, it is right 90.5% of the time.","High precision = fraud analysts don't waste time and good customers are rarely blocked."],
  m_recall:["Recall","<code>TP / (TP + FN)</code> = 86 / 98 = <b>0.878</b>.","Out of 98 real frauds, 86 were caught; 12 slipped through.","Recall drives money saved: each missed fraud costs ≈ €122 on average."],
  m_f1:["F1-score","Harmonic mean of precision and recall = <b>0.891</b>.","It is only high if BOTH precision and recall are high.","A single number to compare models fairly on imbalanced data."],
  m_roc:["ROC-AUC","Area under the ROC curve = <b>0.981</b>.","Probability the model ranks a random fraud above a random legit transaction.","Excellent ranking, but can look optimistic when fraud is very rare — that's why we also use PR-AUC."],
  m_pr:["PR-AUC","Area under the Precision–Recall curve = <b>0.874</b>.","A random model would score only 0.0017 (the fraud rate).","The most honest metric for rare events: 0.874 is ≈ 500× better than random."],
  c_imbalance:["Class Imbalance","284,807 transactions: 284,315 legit vs 492 fraud (0.17%).","The thin red slice is ALL the fraud in the dataset.","Accuracy is misleading here; we must use Precision, Recall, F1 and PR-AUC."],
  c_confusion:["Confusion Matrix","Test set predictions vs reality at threshold 0.5.","Diagonal = correct (TN 56,855 · TP 86). Off-diagonal = errors (FP 9 · FN 12).","Only 9 good customers wrongly blocked; 12 frauds missed — the main lever for improvement."],
  c_roc:["ROC Curve","True positive rate vs false positive rate for every threshold.","The closer a curve hugs the top-left corner, the better. Dashed line = random guess.","XGBoost (0.981) dominates: it catches most fraud at almost zero false alarms."],
  c_pr:["Precision–Recall Curve","Precision vs recall for every threshold.","Top-right = ideal. Bottom dashed line = random baseline (0.0017).","Shows the real trade-off: catching more fraud costs more false alerts. XGBoost keeps precision high longest."],
  c_models:["Model Comparison","4 models scored on Precision, Recall, F1 and PR-AUC.","Taller bars = better. Compare groups of the same color.","XGBoost has the best balance. Random Forest is more precise but misses more fraud. Isolation Forest (unsupervised) is a weak baseline."],
  c_threshold:["Threshold Tuning","How Precision, Recall, F1 and total business cost change with the decision threshold.","Lower threshold = more alerts (↑ recall, ↓ precision). Shaded area = total cost (FN × €122 + FP × €25).","The cost minimum is near 0.40, not the default 0.50 → ≈ 8% lower total cost."],
  c_features:["Feature Importance (SHAP)","Average contribution of each variable to the fraud prediction.","Longer bar = stronger influence. V1–V28 are anonymized PCA components.","V14, V17 and V12 drive most decisions; Amount and Hour add useful business signal for rules."],
  c_hourly:["Fraud Rate by Hour","Share of transactions that are fraud, per hour of day.","Peaks between 0h and 5h; lowest during business hours.","Fraudsters act at night when cardholders sleep → stricter checks at night reduce risk."]
},
fr:{
  m_precision:["Précision","<code>VP / (VP + FP)</code> = 86 / 95 = <b>0,905</b>.","Quand le modèle déclenche une alerte, il a raison 90,5 % du temps.","Précision élevée = les analystes ne perdent pas de temps et les bons clients sont rarement bloqués."],
  m_recall:["Rappel","<code>VP / (VP + FN)</code> = 86 / 98 = <b>0,878</b>.","Sur 98 fraudes réelles, 86 sont détectées ; 12 passent.","Le rappel détermine l'argent économisé : chaque fraude manquée coûte ≈ 122 €."],
  m_f1:["F1-score","Moyenne harmonique de la précision et du rappel = <b>0,891</b>.","Il n'est élevé que si précision ET rappel le sont.","Un seul chiffre pour comparer équitablement les modèles sur données déséquilibrées."],
  m_roc:["ROC-AUC","Aire sous la courbe ROC = <b>0,981</b>.","Probabilité que le modèle classe une fraude au-dessus d'une transaction légitime.","Excellent classement, mais optimiste quand la fraude est rare — d'où l'usage du PR-AUC."],
  m_pr:["PR-AUC","Aire sous la courbe Précision–Rappel = <b>0,874</b>.","Un modèle aléatoire obtiendrait 0,0017 (le taux de fraude).","La métrique la plus honnête pour les événements rares : ≈ 500× mieux que le hasard."],
  c_imbalance:["Déséquilibre des classes","284 807 transactions : 284 315 légitimes vs 492 fraudes (0,17 %).","La fine tranche rouge représente TOUTE la fraude.","L'accuracy est trompeuse ; il faut utiliser Précision, Rappel, F1 et PR-AUC."],
  c_confusion:["Matrice de confusion","Prédictions vs réalité sur le test, seuil 0,5.","Diagonale = correct (VN 56 855 · VP 86). Hors diagonale = erreurs (FP 9 · FN 12).","Seulement 9 bons clients bloqués à tort ; 12 fraudes manquées — principal levier d'amélioration."],
  c_roc:["Courbe ROC","Taux de vrais positifs vs faux positifs pour chaque seuil.","Plus la courbe colle au coin supérieur gauche, mieux c'est. Pointillés = hasard.","XGBoost (0,981) domine : il détecte la plupart des fraudes avec presque aucune fausse alerte."],
  c_pr:["Courbe Précision–Rappel","Précision vs rappel pour chaque seuil.","Coin supérieur droit = idéal. Pointillés bas = référence aléatoire (0,0017).","Montre le vrai compromis : détecter plus coûte plus de fausses alertes. XGBoost garde la précision haute le plus longtemps."],
  c_models:["Comparaison des modèles","4 modèles notés sur Précision, Rappel, F1 et PR-AUC.","Barres plus hautes = meilleur. Comparez les barres de même couleur.","XGBoost offre le meilleur équilibre. Random Forest est plus précis mais rate plus de fraudes. Isolation Forest (non supervisé) est une base faible."],
  c_threshold:["Optimisation du seuil","Évolution de la précision, du rappel, du F1 et du coût selon le seuil.","Seuil bas = plus d'alertes (↑ rappel, ↓ précision). Zone ombrée = coût total (FN × 122 € + FP × 25 €).","Le coût minimum est vers 0,40 et non 0,50 → coût total ≈ 8 % plus bas."],
  c_features:["Importance des variables (SHAP)","Contribution moyenne de chaque variable à la prédiction.","Barre plus longue = influence plus forte. V1–V28 sont des composantes ACP anonymisées.","V14, V17 et V12 pilotent la plupart des décisions ; Montant et Heure apportent un signal métier utile."],
  c_hourly:["Taux de fraude par heure","Part des transactions frauduleuses par heure.","Pics entre 0h et 5h ; minimum en journée.","Les fraudeurs agissent la nuit → des contrôles renforcés la nuit réduisent le risque."]
}};

let lang = localStorage.getItem("lang") || "en";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => { const v = T[lang][el.dataset.i18n]; if (v) el.innerHTML = v; });
  const spans = $("#langBtn").querySelectorAll("span");
  spans[0].classList.toggle("on", lang === "en"); spans[1].classList.toggle("on", lang === "fr");
  drawAll(1);
}
$("#langBtn").onclick = () => { lang = lang === "en" ? "fr" : "en"; localStorage.setItem("lang", lang); applyLang(); };

/* ============ THEME & ACCENT ============ */
const root = document.documentElement;
root.dataset.theme = localStorage.getItem("theme") || "dark";
$("#themeBtn").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme); drawAll(1);
};
function setAccent(c) {
  root.style.setProperty("--accent", c); localStorage.setItem("accent", c);
  $("#accentPicker").value = c;
  $$(".sw[data-c]").forEach(s => s.classList.toggle("active", s.dataset.c.toLowerCase() === c.toLowerCase()));
  drawAll(1);
}
$$(".sw[data-c]").forEach(s => s.onclick = () => setAccent(s.dataset.c));
$("#accentPicker").oninput = e => setAccent(e.target.value);

/* ============ LOADER ============ */
(function loader() {
  const bar = $("#loaderBar"); for (let i = 0; i < 24; i++) bar.appendChild(document.createElement("i"));
  const cells = bar.children; let p = 0;
  const tick = () => {
    p = Math.min(100, p + Math.random() * 7 + 2);
    const on = Math.round(p / 100 * 24);
    [...cells].forEach((c, i) => c.classList.toggle("on", i < on));
    $("#loaderPct").textContent = Math.floor(p) + "%";
    const steps = T[lang].loading; $("#loaderStep").textContent = steps[Math.min(steps.length - 1, Math.floor(p / 100 * (steps.length - 1)))];
    if (p < 100) setTimeout(tick, 70 + Math.random() * 90);
    else setTimeout(() => { $("#loader").classList.add("done"); startCounters(); }, 450);
  };
  tick();
})();

/* ============ STARS ============ */
const sc = $("#stars"), sx = sc.getContext("2d"); let stars = [], mouse = { x: -999, y: -999 };
function initStars() {
  sc.width = innerWidth; sc.height = innerHeight;
  stars = Array.from({ length: Math.min(220, Math.floor(innerWidth * innerHeight / 7000)) }, () => ({
    x: Math.random() * sc.width, y: Math.random() * sc.height, ox: 0, oy: 0,
    r: Math.random() * 1.4 + .3, vx: (Math.random() - .5) * .15, vy: (Math.random() - .5) * .15, t: Math.random() * 6.28
  }));
}
addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
function animStars() {
  sx.clearRect(0, 0, sc.width, sc.height);
  const fg = css("--fg"), ac = css("--accent");
  stars.forEach(s => {
    s.x += s.vx; s.y += s.vy; s.t += .03;
    if (s.x < 0) s.x = sc.width; if (s.x > sc.width) s.x = 0; if (s.y < 0) s.y = sc.height; if (s.y > sc.height) s.y = 0;
    const dx = s.x + s.ox - mouse.x, dy = s.y + s.oy - mouse.y, d = Math.hypot(dx, dy);
    if (d < 130) { const f = (130 - d) / 130 * 2.2; s.ox += dx / d * f; s.oy += dy / d * f; }
    s.ox *= .94; s.oy *= .94;
    sx.globalAlpha = .35 + Math.sin(s.t) * .3 + .2;
    sx.fillStyle = d < 130 ? ac : fg;
    sx.fillRect(s.x + s.ox, s.y + s.oy, s.r * 1.6, s.r * 1.6); // square stars = discrete geometry
  });
  sx.globalAlpha = 1; requestAnimationFrame(animStars);
}

/* ============ COUNTERS & REVEAL ============ */
function startCounters() {
  $$(".count").forEach(el => {
    const to = +el.dataset.to, dec = el.dataset.dec ? +el.dataset.dec : (to % 1 ? 1 : 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + (to * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  const c = e.target.querySelector("canvas[data-chart]");
  if (c && !c.dataset.done) { c.dataset.done = 1; animateChart(c); }
  io.unobserve(e.target);
}), { threshold: .2 });
$$(".section, .card, .kpis").forEach(el => { el.classList.add("reveal"); io.observe(el); });

/* ============ CHART ENGINE ============ */
const css = v => getComputedStyle(root).getPropertyValue(v).trim();
const col = k => k === "muted" ? css("--muted") : css("--" + k);
function setup(c) {
  const r = c.getBoundingClientRect(), d = devicePixelRatio || 1;
  c.width = r.width * d; c.height = r.height * d;
  const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0);
  x.font = "12px Inconsolata, monospace"; x.textBaseline = "middle";
  return { x, w: r.width, h: r.height };
}
function axes(x, w, h, P, xl, yl, yMax = 1, xMax = 1, xTicks = 5) {
  x.strokeStyle = css("--line"); x.fillStyle = css("--muted"); x.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = P.t + (h - P.t - P.b) * (1 - i / 5);
    x.beginPath(); x.moveTo(P.l, y); x.lineTo(w - P.r, y); x.stroke();
    x.textAlign = "right"; x.fillText((yMax * i / 5).toFixed(yMax < 2 ? 1 : 0), P.l - 6, y);
  }
  for (let i = 0; i <= xTicks; i++) {
    const X = P.l + (w - P.l - P.r) * i / xTicks;
    x.textAlign = "center"; x.fillText((xMax * i / xTicks).toFixed(xMax < 2 ? 1 : 0), X, h - P.b + 14);
  }
  x.strokeStyle = css("--fg"); x.lineWidth = 2;
  x.beginPath(); x.moveTo(P.l, P.t); x.lineTo(P.l, h - P.b); x.lineTo(w - P.r, h - P.b); x.stroke();
  x.fillStyle = css("--fg"); x.textAlign = "center"; x.fillText(xl, (P.l + w - P.r) / 2, h - 8);
  x.save(); x.translate(12, (P.t + h - P.b) / 2); x.rotate(-Math.PI / 2); x.fillText(yl, 0, 0); x.restore();
}
function legend(x, items, X, Y) {
  items.forEach(([label, c], i) => {
    x.fillStyle = c; x.fillRect(X, Y + i * 18 - 5, 10, 10);
    x.fillStyle = css("--fg"); x.textAlign = "left"; x.fillText(label, X + 16, Y + i * 18);
  });
}

const CHARTS = {
  imbalance(c, p) {
    const { x, w, h } = setup(c), cx = w * .38, cy = h / 2, R = Math.min(w, h) * .38;
    const fr = .0173 * 4; // visually exaggerated ×4 for readability
    const a0 = -Math.PI / 2, end = a0 + Math.PI * 2 * p;
    x.lineWidth = R * .38;
    x.strokeStyle = css("--blue"); x.beginPath(); x.arc(cx, cy, R * .8, a0, Math.min(end, a0 + Math.PI * 2 * (1 - fr))); x.stroke();
    if (p > .97) { x.strokeStyle = css("--accent"); x.beginPath(); x.arc(cx, cy, R * .8, a0 + Math.PI * 2 * (1 - fr), a0 + Math.PI * 2); x.stroke(); }
    x.fillStyle = css("--fg"); x.textAlign = "center"; x.font = "900 26px Inconsolata"; x.fillText("0.17%", cx, cy - 6);
    x.font = "12px Inconsolata"; x.fillStyle = css("--muted"); x.fillText(T[lang].fraud, cx, cy + 16);
    legend(x, [[`${T[lang].legit} · 284,315`, css("--blue")], [`${T[lang].fraud} · 492`, css("--accent")]], w * .7, h / 2 - 9);
  },
  confusion(c, p) {
    const { x, w, h } = setup(c), L = 80, Tt = 30, S = Math.min((w - L - 20) / 2, (h - Tt - 30) / 2);
    const cells = [["TN", CM.TN, 0, 0, true], ["FP", CM.FP, 1, 0, false], ["FN", CM.FN, 0, 1, false], ["TP", CM.TP, 1, 1, true]];
    const ox = L + (w - L - 20 - S * 2) / 2;
    cells.forEach(([n, v, i, j, ok]) => {
      const X = ox + i * S, Y = Tt + j * S;
      x.fillStyle = ok ? css("--accent") : css("--bg"); x.globalAlpha = ok ? .9 : 1; x.fillRect(X, Y, S, S); x.globalAlpha = 1;
      x.strokeStyle = css("--fg"); x.lineWidth = 2; x.strokeRect(X, Y, S, S);
      x.fillStyle = ok ? "#fff" : css("--fg"); x.textAlign = "center";
      x.font = "900 24px Inconsolata"; x.fillText(Math.round(v * p).toLocaleString(), X + S / 2, Y + S / 2 - 6);
      x.font = "12px Inconsolata"; x.fillText(n, X + S / 2, Y + S / 2 + 16);
    });
    x.fillStyle = css("--muted"); x.font = "12px Inconsolata"; x.textAlign = "center";
    x.fillText(`${T[lang].pred}: ${T[lang].legit}`, ox + S / 2, Tt - 12); x.fillText(`${T[lang].pred}: ${T[lang].fraud}`, ox + S * 1.5, Tt - 12);
    x.textAlign = "right"; x.fillText(T[lang].legit, ox - 8, Tt + S / 2); x.fillText(T[lang].fraud, ox - 8, Tt + S * 1.5);
  },
  roc(c, p) {
    const { x, w, h } = setup(c), P = { l: 46, r: 16, t: 14, b: 40 }, W = w - P.l - P.r, H = h - P.t - P.b;
    axes(x, w, h, P, T[lang].fpr, T[lang].tpr);
    x.setLineDash([5, 5]); x.strokeStyle = css("--muted"); x.lineWidth = 1;
    x.beginPath(); x.moveTo(P.l, P.t + H); x.lineTo(P.l + W, P.t); x.stroke(); x.setLineDash([]);
    MODELS.slice().reverse().forEach(m => {
      const a = 1 / m.ROC - 1; x.strokeStyle = col(m.key); x.lineWidth = m.key === "accent" ? 3 : 2; x.beginPath();
      for (let i = 0; i <= 200 * p; i++) { const f = i / 200, t = Math.pow(f, a); const X = P.l + f * W, Y = P.t + H * (1 - t); i ? x.lineTo(X, Y) : x.moveTo(X, Y); }
      x.stroke();
    });
    legend(x, MODELS.map(m => [`${m.name} ${m.ROC}`, col(m.key)]), P.l + W * .45, P.t + H * .6);
  },
  pr(c, p) {
    const { x, w, h } = setup(c), P = { l: 46, r: 16, t: 14, b: 40 }, W = w - P.l - P.r, H = h - P.t - P.b;
    axes(x, w, h, P, T[lang].recall, T[lang].precision);
    x.setLineDash([5, 5]); x.strokeStyle = css("--muted"); x.beginPath(); x.moveTo(P.l, P.t + H * .995); x.lineTo(P.l + W, P.t + H * .995); x.stroke(); x.setLineDash([]);
    MODELS.slice().reverse().forEach(m => {
      const k = m.PR / (1 - m.PR); x.strokeStyle = col(m.key); x.lineWidth = m.key === "accent" ? 3 : 2; x.beginPath();
      for (let i = 0; i <= 200 * p; i++) { const r = i / 200, pr = Math.max(.002, 1 - Math.pow(r, k)); const X = P.l + r * W, Y = P.t + H * (1 - pr); i ? x.lineTo(X, Y) : x.moveTo(X, Y); }
      x.stroke();
    });
    legend(x, MODELS.map(m => [`${m.name} ${m.PR}`, col(m.key)]), P.l + 10, P.t + H * .55);
  },
  models(c, p) {
    const { x, w, h } = setup(c), P = { l: 46, r: 16, t: 30, b: 40 }, W = w - P.l - P.r, H = h - P.t - P.b;
    axes(x, w, h, P, "", "Score", 1, 1, 0);
    const mets = ["P", "R", "F1", "PR"], labels = ["Precision", "Recall", "F1", "PR-AUC"];
    const gw = W / mets.length, bw = gw * .8 / MODELS.length;
    mets.forEach((k, gi) => {
      MODELS.forEach((m, mi) => {
        const v = m[k] * p, X = P.l + gi * gw + gw * .1 + mi * bw, bh = H * v;
        x.fillStyle = col(m.key); x.fillRect(X, P.t + H - bh, bw - 3, bh);
        if (p === 1 && bw > 22) { x.fillStyle = css("--fg"); x.textAlign = "center"; x.font = "11px Inconsolata"; x.fillText(m[k].toFixed(2), X + bw / 2 - 1, P.t + H - bh - 8); }
      });
      x.fillStyle = css("--fg"); x.font = "800 12px Inconsolata"; x.textAlign = "center"; x.fillText(labels[gi], P.l + gi * gw + gw / 2, h - P.b + 14);
    });
    x.font = "12px Inconsolata";
    MODELS.forEach((m, i) => { x.fillStyle = col(m.key); x.fillRect(P.l + i * 140, 8, 10, 10); x.fillStyle = css("--fg"); x.textAlign = "left"; x.fillText(m.name, P.l + i * 140 + 16, 13); });
  },
  threshold(c, p) {
    const { x, w, h } = setup(c), P = { l: 46, r: 16, t: 30, b: 40 }, W = w - P.l - P.r, H = h - P.t - P.b;
    axes(x, w, h, P, T[lang].threshold, "Score");
    const R = t => .93 - .2 * t * t, Pr = t => Math.min(.99, .02 + .9 * (1 - Math.exp(-7 * t)));
    const cost = t => { const tp = 98 * R(t), fp = tp / Pr(t) - tp; return (98 - tp) * 122 + fp * 25; };
    const ts = []; for (let t = .05; t <= .95; t += .01) ts.push(t);
    const cs = ts.map(cost), cmax = Math.max(...cs), cmin = Math.min(...cs), topt = ts[cs.indexOf(cmin)];
    const X = t => P.l + t * W, Y = v => P.t + H * (1 - v), n = Math.floor(ts.length * p);
    x.fillStyle = css("--muted"); x.globalAlpha = .18; x.beginPath(); x.moveTo(X(ts[0]), Y(0));
    ts.slice(0, n).forEach((t, i) => x.lineTo(X(t), Y(cs[i] / cmax))); x.lineTo(X(ts[Math.max(0, n - 1)]), Y(0)); x.fill(); x.globalAlpha = 1;
    const line = (f, c, lw) => { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); ts.slice(0, n).forEach((t, i) => i ? x.lineTo(X(t), Y(f(t))) : x.moveTo(X(t), Y(f(t)))); x.stroke(); };
    line(Pr, css("--blue"), 2.5); line(R, css("--yellow"), 2.5); line(t => 2 * Pr(t) * R(t) / (Pr(t) + R(t)), css("--accent"), 3);
    if (p === 1) {
      x.setLineDash([6, 4]); x.strokeStyle = css("--fg"); x.lineWidth = 1.5; x.beginPath(); x.moveTo(X(topt), P.t); x.lineTo(X(topt), P.t + H); x.stroke();
      x.strokeStyle = css("--muted"); x.beginPath(); x.moveTo(X(.5), P.t); x.lineTo(X(.5), P.t + H); x.stroke(); x.setLineDash([]);
      x.fillStyle = css("--fg"); x.textAlign = "left"; x.font = "800 12px Inconsolata";
      x.fillText(`${T[lang].optimal} ≈ ${topt.toFixed(2)} · €${Math.round(cmin)}`, X(topt) + 6, P.t + H - 14);
      x.fillStyle = css("--muted"); x.font = "12px Inconsolata"; x.fillText(`0.50 · €${Math.round(cost(.5))}`, X(.5) + 6, P.t + H - 32);
    }
    const items = [["Precision", css("--blue")], ["Recall", css("--yellow")], ["F1", css("--accent")], [T[lang].cost, css("--muted")]];
    items.forEach(([l, c], i) => { x.fillStyle = c; x.fillRect(P.l + i * 120, 8, 10, 10); x.fillStyle = css("--fg"); x.textAlign = "left"; x.fillText(l, P.l + i * 120 + 16, 13); });
  },
  features(c, p) {
    const { x, w, h } = setup(c), L = 70, R = 50, rowH = (h - 20) / FEATURES.length, max = FEATURES[0][1];
    FEATURES.forEach(([n, v], i) => {
      const Y = 10 + i * rowH, bw = (w - L - R) * v / max * p;
      x.fillStyle = css("--fg"); x.textAlign = "right"; x.fillText(n, L - 10, Y + rowH / 2);
      x.fillStyle = i < 3 ? css("--accent") : (["Amount", "Hour"].includes(n) ? css("--yellow") : css("--blue"));
      x.fillRect(L, Y + rowH * .18, bw, rowH * .64);
      x.fillStyle = css("--muted"); x.textAlign = "left"; x.fillText((v * p).toFixed(3), L + bw + 6, Y + rowH / 2);
    });
  },
  hourly(c, p) {
    const { x, w, h } = setup(c), P = { l: 46, r: 16, t: 14, b: 40 }, W = w - P.l - P.r, H = h - P.t - P.b, max = .8;
    axes(x, w, h, P, T[lang].hour, T[lang].rate, max, 24, 6);
    const bw = W / 24;
    HOURLY.forEach((v, i) => {
      const bh = H * v / max * p;
      x.fillStyle = (i <= 5 || i >= 23) ? css("--accent") : css("--blue");
      x.fillRect(P.l + i * bw + 1, P.t + H - bh, bw - 2, bh);
    });
  }
};

function animateChart(c) {
  const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 1100), e = 1 - Math.pow(1 - k, 3);
    CHARTS[c.dataset.chart](c, e); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function drawAll(p = 1) { $$("canvas[data-chart]").forEach(c => { if (c.dataset.done) CHARTS[c.dataset.chart](c, p); }); }

/* ============ MODAL ============ */
const modal = $("#modal");
function openModal(key) {
  const d = M[lang][key]; if (!d) return;
  $("#modalTitle").textContent = d[0];
  $("#modalBody").innerHTML = `<h4>${T[lang].h_what}</h4><p>${d[1]}</p><h4>${T[lang].h_read}</h4><p>${d[2]}</p><h4>${T[lang].h_biz}</h4><p>${d[3]}</p>`;
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
}
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); };
$$("[data-modal]").forEach(b => b.onclick = () => openModal(b.dataset.modal));
$("#modalClose").onclick = closeModal;
modal.onclick = e => { if (e.target === modal) closeModal(); };
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ============ INIT ============ */
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { initStars(); drawAll(1); }, 150); });
initStars(); animStars();
setAccent(localStorage.getItem("accent") || "#E63946");
applyLang();
