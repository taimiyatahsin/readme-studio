"use strict";

const STORAGE_KEY = "readme-studio-v1";
const TEXT_FIELDS = [
  "name", "tagline", "about", "location", "learning", "working",
  "customSkills", "github", "linkedin", "portfolio", "email",
  "twitter", "instagram",
  "project1Name", "project1Link", "project1Desc",
  "project2Name", "project2Link", "project2Desc",
  "project3Name", "project3Link", "project3Desc"
];
const TOGGLES = ["showStats", "showLanguages", "showVisitors"];

const el = (id) => document.getElementById(id);
const value = (id) => el(id).value.trim();

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanHandle(raw) {
  return raw.trim().replace(/^@/, "").replace(/\/+$/, "").split("/").pop();
}

function safeUrl(raw) {
  const url = raw.trim();
  if (!url) return "";
  if (/^(https?:\/\/|mailto:)/i.test(url)) return url;
  if (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(url)) return "https://" + url;
  return "";
}

function socialLinks(data) {
  const links = [];
  const gh = cleanHandle(data.github);
  if (gh) links.push({ label: "GitHub", text: "@" + gh, url: "https://github.com/" + encodeURIComponent(gh) });
  if (data.linkedin) {
    const url = data.linkedin.includes("linkedin.com")
      ? safeUrl(data.linkedin)
      : "https://www.linkedin.com/in/" + encodeURIComponent(cleanHandle(data.linkedin));
    if (url) links.push({ label: "LinkedIn", text: cleanHandle(data.linkedin), url });
  }
  const portfolio = safeUrl(data.portfolio);
  if (portfolio) links.push({ label: "Portfolio", text: data.portfolio.replace(/^https?:\/\//, ""), url: portfolio });
  if (data.email) links.push({ label: "Email", text: data.email, url: "mailto:" + data.email });
  const x = cleanHandle(data.twitter);
  if (x) links.push({ label: "X", text: "@" + x, url: "https://x.com/" + encodeURIComponent(x) });
  const ig = cleanHandle(data.instagram);
  if (ig) links.push({ label: "Instagram", text: "@" + ig, url: "https://www.instagram.com/" + encodeURIComponent(ig) });
  return links;
}

function collect() {
  const data = {};
  TEXT_FIELDS.forEach((id) => { data[id] = value(id); });
  TOGGLES.forEach((id) => { data[id] = el(id).checked; });
  data.theme = document.querySelector('input[name="theme"]:checked').value;
  const checked = Array.from(document.querySelectorAll('input[name="skill"]:checked')).map((i) => i.value);
  const custom = data.customSkills.split(",").map((s) => s.trim()).filter(Boolean);
  data.skills = Array.from(new Set([...checked, ...custom]));
  data.projects = [1, 2, 3].map((n) => ({
    name: data["project" + n + "Name"],
    link: safeUrl(data["project" + n + "Link"]),
    desc: data["project" + n + "Desc"]
  })).filter((p) => p.name);
  return data;
}

function factsList(data) {
  const facts = [];
  if (data.location) facts.push("- **Location:** " + data.location);
  if (data.working) facts.push("- **Currently working on:** " + data.working);
  if (data.learning) facts.push("- **Currently learning:** " + data.learning);
  return facts;
}

function projectsList(data) {
  return data.projects.map((p) => {
    const title = p.link ? "**[" + p.name + "](" + p.link + ")**" : "**" + p.name + "**";
    return "- " + title + (p.desc ? " — " + p.desc : "");
  });
}

function connectList(data) {
  return socialLinks(data).map((l) => "- **" + l.label + ":** [" + l.text + "](" + l.url + ")");
}

function statsBlock(data) {
  const gh = cleanHandle(data.github);
  if (!gh || (!data.showStats && !data.showLanguages && !data.showVisitors)) return [];
  const user = encodeURIComponent(gh);
  const theme = data.theme === "dark" ? "tokyonight" : data.theme === "cute" ? "rose" : "default";
  const lines = ["## GitHub Stats", ""];
  if (data.showStats) {
    lines.push("![GitHub stats](https://github-readme-stats.vercel.app/api?username=" + user + "&show_icons=true&theme=" + theme + ")");
    lines.push("");
  }
  if (data.showLanguages) {
    lines.push("![Top languages](https://github-readme-stats.vercel.app/api/top-langs/?username=" + user + "&layout=compact&theme=" + theme + ")");
    lines.push("");
  }
  if (data.showVisitors) {
    lines.push("![Profile visitors](https://komarev.com/ghpvc/?username=" + user + "&label=Profile%20views&color=ff8fab&style=flat)");
    lines.push("");
  }
  return lines;
}

function generateMarkdown(data) {
  const name = data.name || "Your Name";
  const lines = [];

  if (data.theme === "cute") {
    lines.push("# 🎀 Hi, I'm " + name);
    lines.push("");
    if (data.tagline) lines.push("> " + data.tagline, "");
    if (data.about) lines.push(data.about, "");
    const facts = factsList(data);
    if (facts.length) lines.push("## 🌸 A little about me", "", ...facts, "");
    if (data.skills.length) lines.push("## 🧁 Skills", "", data.skills.map((s) => "`" + s + "`").join(" "), "");
    if (data.projects.length) lines.push("## ✨ Projects", "", ...projectsList(data), "");
    lines.push(...statsBlock(data));
    const connect = connectList(data);
    if (connect.length) lines.push("## 💌 Connect with me", "", ...connect, "");
  } else if (data.theme === "dark") {
    lines.push("# " + name);
    lines.push("");
    if (data.tagline) lines.push("**" + data.tagline + "**", "");
    if (data.about) lines.push(data.about, "");
    const facts = factsList(data);
    if (facts.length) lines.push("## About", "", ...facts, "");
    if (data.skills.length) lines.push("## Tech Stack", "", data.skills.map((s) => "`" + s + "`").join(" "), "");
    if (data.projects.length) lines.push("## Featured Projects", "", ...projectsList(data), "");
    lines.push(...statsBlock(data));
    const connect = connectList(data);
    if (connect.length) lines.push("## Connect", "", ...connect, "");
  } else if (data.theme === "developer") {
    lines.push("# Hi, I'm " + name);
    lines.push("");
    if (data.tagline) lines.push(data.tagline, "");
    lines.push("```text");
    if (data.location) lines.push("location  : " + data.location);
    if (data.working) lines.push("working on: " + data.working);
    if (data.learning) lines.push("learning  : " + data.learning);
    if (!data.location && !data.working && !data.learning) lines.push("building and learning, one commit at a time");
    lines.push("```", "");
    if (data.about) lines.push("## About Me", "", data.about, "");
    if (data.skills.length) lines.push("## Skills", "", data.skills.map((s) => "- " + s).join("\n"), "");
    if (data.projects.length) lines.push("## Projects", "", ...projectsList(data), "");
    lines.push(...statsBlock(data));
    const connect = connectList(data);
    if (connect.length) lines.push("## Connect With Me", "", ...connect, "");
  } else {
    lines.push("# Hi, I'm " + name);
    lines.push("");
    if (data.tagline) lines.push(data.tagline, "");
    if (data.about) lines.push(data.about, "");
    const facts = factsList(data);
    if (facts.length) lines.push(...facts, "");
    if (data.skills.length) lines.push("## Skills", "", data.skills.map((s) => "`" + s + "`").join(" "), "");
    if (data.projects.length) lines.push("## Projects", "", ...projectsList(data), "");
    lines.push(...statsBlock(data));
    const connect = connectList(data);
    if (connect.length) lines.push("## Connect with me", "", ...connect, "");
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

/* Minimal, safe markdown renderer for the markdown generated above.
   All user input is escaped before any formatting is applied. */
function renderInline(text) {
  let html = escapeHtml(text);
  html = html.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, url) =>
    '<img alt="' + alt + '" src="' + url + '" loading="lazy">');
  html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
    if (!/^(https?:\/\/|mailto:)/i.test(url)) return label;
    return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + "</a>";
  });
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  return html;
}

function renderMarkdown(markdown) {
  const lines = markdown.split("\n");
  const out = [];
  let inList = false;
  let inCode = false;
  let codeLines = [];

  const closeList = () => { if (inList) { out.push("</ul>"); inList = false; } };

  lines.forEach((line) => {
    if (line.startsWith("```")) {
      if (inCode) {
        out.push("<pre><code>" + escapeHtml(codeLines.join("\n")) + "</code></pre>");
        codeLines = [];
        inCode = false;
      } else {
        closeList();
        inCode = true;
      }
      return;
    }
    if (inCode) { codeLines.push(line); return; }

    const trimmed = line.trim();
    if (!trimmed) { closeList(); return; }
    if (/^---+$/.test(trimmed)) { closeList(); out.push("<hr>"); return; }
    if (trimmed.startsWith("### ")) { closeList(); out.push("<h3>" + renderInline(trimmed.slice(4)) + "</h3>"); return; }
    if (trimmed.startsWith("## ")) { closeList(); out.push("<h2>" + renderInline(trimmed.slice(3)) + "</h2>"); return; }
    if (trimmed.startsWith("# ")) { closeList(); out.push("<h1>" + renderInline(trimmed.slice(2)) + "</h1>"); return; }
    if (trimmed.startsWith("> ")) { closeList(); out.push("<blockquote>" + renderInline(trimmed.slice(2)) + "</blockquote>"); return; }
    if (trimmed.startsWith("- ")) {
      if (!inList) { out.push("<ul>"); inList = true; }
      out.push("<li>" + renderInline(trimmed.slice(2)) + "</li>");
      return;
    }
    closeList();
    out.push("<p>" + renderInline(trimmed) + "</p>");
  });
  closeList();
  if (inCode) out.push("<pre><code>" + escapeHtml(codeLines.join("\n")) + "</code></pre>");
  return out.join("\n");
}

let currentMarkdown = "";

function update() {
  const data = collect();
  currentMarkdown = generateMarkdown(data);
  const preview = el("previewPane");
  preview.className = "preview-card theme-" + data.theme;
  preview.innerHTML = renderMarkdown(currentMarkdown);
  el("markdownCode").textContent = currentMarkdown;
  const wantsCards = data.showStats || data.showLanguages || data.showVisitors;
  el("statsHint").hidden = !(wantsCards && !cleanHandle(data.github));
  save(data);
}

function save(data) {
  try {
    const state = { theme: data.theme, skills: data.skills };
    TEXT_FIELDS.forEach((id) => { state[id] = data[id]; });
    TOGGLES.forEach((id) => { state[id] = data[id]; });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) { /* storage unavailable; the tool still works */ }
}

function applyState(state) {
  TEXT_FIELDS.forEach((id) => { el(id).value = state[id] || ""; });
  TOGGLES.forEach((id) => { el(id).checked = Boolean(state[id]); });
  const theme = ["minimal", "cute", "dark", "developer"].includes(state.theme) ? state.theme : "minimal";
  document.querySelector('input[name="theme"][value="' + theme + '"]').checked = true;
  const skills = Array.isArray(state.skills) ? state.skills : [];
  const known = [];
  document.querySelectorAll('input[name="skill"]').forEach((input) => {
    input.checked = skills.includes(input.value);
    if (input.checked) known.push(input.value);
  });
  if (!state.customSkills) {
    el("customSkills").value = skills.filter((s) => !known.includes(s)).join(", ");
  }
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) applyState(JSON.parse(raw));
  } catch (err) { /* start blank */ }
}

const SAMPLE = {
  theme: "cute",
  name: "Taimiya Tahsin",
  tagline: "CSE student building cute, useful web tools",
  about: "I enjoy turning small ideas into polished web projects and learning by building in public.",
  location: "Barishal, Bangladesh",
  learning: "JavaScript, Git and GitHub",
  working: "README Studio and other small web tools",
  customSkills: "Problem Solving, VS Code",
  skills: ["HTML", "CSS", "JavaScript", "Git", "GitHub", "C"],
  github: "taimiyatahsin",
  linkedin: "taimiyatahsin",
  portfolio: "https://taimiyatahsin.github.io/",
  email: "",
  twitter: "",
  instagram: "",
  project1Name: "Color Palette Generator",
  project1Link: "https://github.com/taimiyatahsin/color-palette-generator",
  project1Desc: "171 named palette styles with contrast checks and CSS/Tailwind export.",
  project2Name: "Mewmoji",
  project2Link: "https://github.com/taimiyatahsin/mewmoji",
  project2Desc: "A searchable aesthetic emoji, kaomoji and symbol library.",
  project3Name: "NU CSE Notes Store",
  project3Link: "https://github.com/taimiyatahsin/nu-cse-notes-store",
  project3Desc: "Exam suggestions and solved resources for CSE students.",
  showStats: false,
  showLanguages: false,
  showVisitors: false
};

let toastTimer = null;
function toast(message) {
  const box = el("toast");
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("show"), 2600);
}

async function copyMarkdown() {
  try {
    await navigator.clipboard.writeText(currentMarkdown);
    toast("Markdown copied. Paste it into your profile README.md");
  } catch (err) {
    const area = document.createElement("textarea");
    area.value = currentMarkdown;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    toast("Markdown copied. Paste it into your profile README.md");
  }
}

function downloadMarkdown() {
  const blob = new Blob([currentMarkdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "README.md";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  toast("README.md downloaded");
}

function setTab(showPreview) {
  el("previewPane").hidden = !showPreview;
  el("markdownPane").hidden = showPreview;
  el("tabPreview").classList.toggle("is-active", showPreview);
  el("tabMarkdown").classList.toggle("is-active", !showPreview);
  el("tabPreview").setAttribute("aria-selected", String(showPreview));
  el("tabMarkdown").setAttribute("aria-selected", String(!showPreview));
}

el("readmeForm").addEventListener("input", update);
el("readmeForm").addEventListener("change", update);
el("copyBtn").addEventListener("click", copyMarkdown);
el("downloadBtn").addEventListener("click", downloadMarkdown);
el("tabPreview").addEventListener("click", () => setTab(true));
el("tabMarkdown").addEventListener("click", () => setTab(false));
el("sampleBtn").addEventListener("click", () => {
  applyState(SAMPLE);
  update();
  toast("Sample data loaded. Make it yours.");
});
el("resetBtn").addEventListener("click", () => {
  applyState({ theme: "minimal", skills: [] });
  try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
  update();
  toast("Cleared. Start fresh.");
});

load();
update();
