// Checks contact-form alerts with fake network calls (nothing is really sent).  Run:  node tests/run-alert-tests.mjs
import fs from "fs"; import os from "os"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "w-"));
for (const f of ["index", "knowledge"]) fs.writeFileSync(path.join(tmp, f + ".mjs"), fs.readFileSync(path.join(root, "worker", f + ".js"), "utf8").replace("./knowledge.js", "./knowledge.mjs"));
const worker = (await import(pathToFileURL(path.join(tmp, "index.mjs")).href)).default;
const ORIGIN = "https://chauhansahiil.github.io"; let calls = [], fail = [], n = 0, bad = 0;
globalThis.fetch = async (u, o) => { calls.push({ u: String(u), b: JSON.parse(o.body) }); return { ok: !fail.some(x => String(u).includes(x)), status: 200 }; };
console.log = (l => (...a) => { if (!String(a[0]).includes("failed")) l(...a); })(console.log);
const base = { ALLOWED_ORIGINS: ORIGIN, SHEETDB_URL: "https://sheet.example/x" };
const tg = { TELEGRAM_BOT_TOKEN: "TOK", TELEGRAM_CHAT_ID: "42" }, mail = { RESEND_API_KEY: "KEY", ALERT_EMAIL: "me@example.com" };
const good = { name: "Asha Rao", email: "asha@company.com", phone: "9876543210", message: "We have a role <b>for</b> you" };
async function send(env, body = good, ip = "1.1.1." + ++n) { calls = []; const r = await worker.fetch(new Request("https://w.example/contact", { method: "POST", headers: { Origin: ORIGIN, "CF-Connecting-IP": ip }, body: JSON.stringify(body) }), env); return { status: r.status, json: await r.json() }; }
const check = (name, ok) => { console.log((ok ? "PASS " : "FAIL ") + name); if (!ok) bad++; };
const to = s => calls.find(c => c.u.includes(s));
let r = await send(base); check("without alert secrets the form works as before", r.json.ok && calls.length === 1);
r = await send({ ...base, ...tg }); check("Telegram alert is sent with the message", r.json.ok && to("telegram").b.chat_id === "42" && to("telegram").b.text.includes("Asha Rao") && to("telegram").b.text.includes("<b>for</b>") && !to("telegram").b.parse_mode);
r = await send({ ...base, ...tg, ...mail }); check("email alert goes to you, reply goes to the sender", to("resend").b.to[0] === "me@example.com" && to("resend").b.reply_to === "asha@company.com" && !!to("telegram"));
fail = ["telegram"]; r = await send({ ...base, ...tg }); check("a failed alert does not break the form", r.json.ok === true);
fail = ["sheet"]; r = await send({ ...base, ...tg }); check("if the sheet fails you still get it, with a warning", r.json.ok && to("telegram").b.text.includes("NOT saved"));
fail = ["sheet", "telegram"]; r = await send({ ...base, ...tg }); check("if everything fails the visitor is told", r.status === 502);
fail = []; r = await send({ ...base, ...tg }, { ...good, website: "spam" }); check("spam trap sends nothing", calls.length === 0);
r = await send({ ...base, ...tg }, { ...good, email: "bad" }); check("invalid input sends nothing", r.status === 400 && calls.length === 0);
for (let i = 0; i < 9; i++) r = await send({ ...base, ...tg }, good, "9.9.9.9"); check("rapid repeats from one address are blocked", r.status === 429);
const s = await (await worker.fetch(new Request("https://w.example/alerts-status"), { ...base, ...tg })).json();
check("status shows true/false only", s.telegram === true && s.email === false && !JSON.stringify(s).includes("TOK"));
console.log(bad ? bad + " check(s) failed" : "All alert checks passed"); process.exit(bad ? 1 : 0);
