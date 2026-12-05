// Checks the question data in index.html: script parses, every set has 10 questions,
// every question has 4 choices, a valid answer, an explanation and a tip, and no stem repeats across days.
// Usage: node tools/validate.js
const fs = require("fs"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const script = html.slice(html.indexOf("<script>") + 8, html.lastIndexOf("</script>"));
new Function(script); // throws on a syntax error
const DAYS = new Function(script.slice(0, script.indexOf("const LETTERS")) + ";return DAYS")();
const choiceOrder = new Function(script.slice(script.indexOf("const SPOTS"), script.indexOf("function qHTML")) + ";return choiceOrder")();
let errors = 0; const seen = new Map();
DAYS.forEach((d, di) => {
  if (d.label !== "Day " + (di + 1)) { console.log(`label: ${d.label} should be Day ${di + 1}`); errors++; }
  if (d.sets.length !== 5) { console.log(`${d.label}: ${d.sets.length} sets, need 5`); errors++; }
  d.sets.forEach((s, si) => {
    if (s.qs.length !== 10) { console.log(`${d.label} set ${si + 1}: ${s.qs.length} questions`); errors++; }
    s.qs.forEach((q, qi) => {
      const where = `${d.label} set ${si + 1} q${qi + 1}`;
      if (q.o.length !== 4 || new Set(q.o).size !== 4) { console.log(where + ": needs 4 different choices"); errors++; }
      if (!(Number.isInteger(q.a) && q.a >= 0 && q.a < 4)) { console.log(where + ": bad answer index"); errors++; }
      if (!q.e || !q.t) { console.log(where + ": missing explanation or tip"); errors++; }
      const sig = q.q + " | " + q.o.slice().sort().join(" | ");
      if (!s.passage) { if (seen.has(sig)) { console.log(where + ": repeats " + seen.get(sig)); errors++; } else seen.set(sig, where); }
    });
  });
  console.log(d.label + "  " + d.sets.map((s, si) => s.qs.map((q, qi) => "ABCD"[choiceOrder(4, q.a, di === 0 ? null : qi + si * 3 + di * 7).indexOf(q.a)]).join("")).join(" "));
});
console.log(errors ? `${errors} problem(s)` : `OK: ${DAYS.length} days`);
process.exit(errors ? 1 : 0);
