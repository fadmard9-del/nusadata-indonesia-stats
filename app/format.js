// Small formatting helpers shared by the views.

function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// 48274 (thousands) -> "48.27 million"
function fmtMillions(thousands) {
  const m = thousands / 1000;
  return (m >= 10 ? m.toFixed(2) : m.toFixed(3)).replace(/\.?0+$/, "") + " million";
}

function fmtPct(x, digits = 1) {
  return x.toFixed(digits) + "%";
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
