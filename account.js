"use strict";

const USER_PREFIX = "funWorldUser:";
const SESSION_KEY = "funWorldCurrentUser";
const GAME_NAMES = { animal: "Animal Friends", fruit: "Fruit Shop", shapes: "Shapes & Colors", feelings: "Feelings & Friendship", routine: "Daily Routine", safety: "Traffic Safety", kindness: "Kindness Corner" };
const $ = id => document.getElementById(id);
const normalizeEmail = value => value.trim().toLowerCase();
const userKey = email => USER_PREFIX + normalizeEmail(email);
function readUser(email) { try { return JSON.parse(localStorage.getItem(userKey(email)) || "null"); } catch { return null; } }
function currentUser() { try { const email = localStorage.getItem(SESSION_KEY); return email ? readUser(email) : null; } catch { return null; } }
function saveUser(user) { localStorage.setItem(userKey(user.email), JSON.stringify(user)); }
function setMessage(node, message, error = false) { if (!node) return; node.textContent = message; node.classList.toggle("error", error); }
function getScoped(key, fallback = "0") { const email = localStorage.getItem(SESSION_KEY); return localStorage.getItem(email ? `${key}:${email}` : key) || fallback; }
function getLevelData() { try { return JSON.parse(getScoped("funWorldLevelStars", "{}")); } catch { return {}; } }
async function hashPassword(password, salt) {
  if (!crypto?.subtle) throw new Error("Password setup needs a modern browser. Please try again in Chrome, Edge, or Safari.");
  const encoder = new TextEncoder();
  const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: encoder.encode(salt), iterations: 150000, hash: "SHA-256" }, material, 256);
  return [...new Uint8Array(bits)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}
function makeSalt() { return [...crypto.getRandomValues(new Uint8Array(16))].map(byte => byte.toString(16).padStart(2, "0")).join(""); }

function initAccountForm() {
  const form = $("account-form"); if (!form) return;
  let mode = location.hash === "#register" ? "register" : "login";
  const setMode = next => {
    mode = next;
    const registering = mode === "register";
    $("register-tab").classList.toggle("active", registering);
    $("login-tab").classList.toggle("active", !registering);
    $("name-wrap").hidden = !registering; $("confirm-wrap").hidden = !registering;
    $("student-name").required = registering; $("confirm-password").required = registering;
    $("password").autocomplete = registering ? "new-password" : "current-password";
    $("form-title").textContent = registering ? "Create your account" : "Welcome back!";
    $("form-help").textContent = registering ? "A grown-up can help you set this up." : "Log in to see your stars and adventures.";
    $("submit-button").innerHTML = registering ? "Create account <span aria-hidden=\"true\">→</span>" : "Log in <span aria-hidden=\"true\">→</span>";
    setMessage($("form-message"), "");
  };
  $("login-tab").addEventListener("click", () => setMode("login"));
  $("register-tab").addEventListener("click", () => setMode("register"));
  form.addEventListener("submit", async event => {
    event.preventDefault(); setMessage($("form-message"), "");
    const email = normalizeEmail($("email").value), password = $("password").value;
    try {
      if (mode === "register") {
        if (password !== $("confirm-password").value) return setMessage($("form-message"), "Those passwords don’t match yet. Try again!", true);
        if (readUser(email)) return setMessage($("form-message"), "There’s already an account with that email. Try logging in.", true);
        const salt = makeSalt();
        saveUser({ email, name: $("student-name").value.trim(), salt, passwordHash: await hashPassword(password, salt), createdAt: Date.now() });
      } else {
        const user = readUser(email);
        if (!user || await hashPassword(password, user.salt) !== user.passwordHash) return setMessage($("form-message"), "That email and password don’t match. Try again.", true);
      }
      localStorage.setItem(SESSION_KEY, email);
      location.href = "dashboard.html";
    } catch (error) { setMessage($("form-message"), error.message || "We couldn’t save your account on this device.", true); }
  });
  setMode(mode);
}

function initResetForm() {
  const form = $("reset-form"); if (!form) return;
  form.addEventListener("submit", async event => {
    event.preventDefault(); setMessage($("reset-message"), "");
    const email = normalizeEmail($("reset-email").value), first = $("new-password").value;
    if (first !== $("new-password-confirm").value) return setMessage($("reset-message"), "Those passwords don’t match yet. Try again!", true);
    const user = readUser(email);
    if (!user) return setMessage($("reset-message"), "We couldn’t find that account on this device. Check the email or create an account.", true);
    try {
      user.salt = makeSalt(); user.passwordHash = await hashPassword(first, user.salt); saveUser(user);
      setMessage($("reset-message"), "Password updated! You can log in now."); form.reset();
    } catch (error) { setMessage($("reset-message"), error.message || "We couldn’t update your password.", true); }
  });
}

function requireUser() {
  const user = currentUser();
  if (!user) { location.href = "account.html"; return null; }
  return user;
}
function initDashboard() {
  if (!$("dashboard-stars")) return;
  const user = requireUser(); if (!user) return;
  $("hello-name").textContent = `Hi, ${user.name || "superstar"}!`;
  $("dashboard-stars").textContent = Number(getScoped("funWorldStars", "0")) || 0;
  const data = getLevelData(), list = $("progress-list");
  Object.entries(GAME_NAMES).forEach(([key, name]) => {
    const total = [0, 1, 2, 3, 4].reduce((sum, level) => sum + (Number(data[`${key}:${level}`]) || 0), 0);
    const row = document.createElement("div"); row.className = "progress-row";
    const title = document.createElement("strong"); title.textContent = name;
    const stars = document.createElement("span"); stars.textContent = `⭐ ${total}`;
    row.append(title, stars); list.append(row);
  });
  $("logout-button").addEventListener("click", () => { localStorage.removeItem(SESSION_KEY); location.href = "index.html"; });
}
function initProfile() {
  const form = $("profile-form"); if (!form) return;
  const user = requireUser(); if (!user) return;
  $("profile-name").value = user.name || ""; $("profile-email").value = user.email;
  form.addEventListener("submit", event => {
    event.preventDefault(); user.name = $("profile-name").value.trim(); saveUser(user);
    setMessage($("profile-message"), "Profile saved. Nice work!");
  });
  $("delete-account").addEventListener("click", () => {
    if (!confirm("Delete your account and sign out from this device? Your saved stars will stay on this device.")) return;
    localStorage.removeItem(userKey(user.email)); localStorage.removeItem(SESSION_KEY); location.href = "index.html";
  });
}
document.addEventListener("DOMContentLoaded", () => { initAccountForm(); initResetForm(); initDashboard(); initProfile(); });
