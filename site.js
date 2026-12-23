// Skins, switches, birds and movement. What you choose is kept in this browser and sent nowhere.
(() => {
  const root = document.documentElement, body = document.body, up = body.dataset.up;
  // Every app has its own skins, and the site remembers one for each.
  const set = body.dataset.set, skins = {"weather":{"toybox":["Toybox","5AB599","99DBBF","1C2470","C02C26","FFFFFF"],"blossom":["Blossom","AED5E4","DCF1F6","8A1F4B","8A1F4B","FFFFFF"],"bakery":["Bakery","8FD2C0","C1EADF","5A2E12","5A2E12","FFF3DC"],"aurora":["Aurora","C3A4DC","90B5F5","4A1D66","4A1D66","FFFFFF"],"arcade":["Arcade","1B1051","32207C","FFE45C","FFE45C","1B1051"],"lemonade":["Lemonade","FBE059","FDEF85","96204A","96204A","FFFFFF"],"egypt":["Egypt","3F9D99","73C8BE","0E1C4F","0E1C4F","FFE3A3"],"candycane":["Candy Cane","0F4A2A","1C633A","FBF1E2","FBF1E2","A51F26"],"palace":["Palace","0C5646","1A725D","FFEFC9","FFC95C","7A1510"],"ivory":["Ivory","5C4731","7A6143","FFF6E3","FFF6E3","5C4731"],"haze":["Haze","DADADE","EDEDEF","2B2B30","C9400F","FFFFFF"],"ripcord":["Ripcord","CDC5B8","E6DFD4","2C2A28","C9400F","FFFFFF"]},"moon":{"moonrock":["Moon Rock","616EB1","4A5796","FFFFFF","F4F1EC","343B78"],"cheese":["Cheese","75B8F6","589BE1","10295C","FFD04F","4A2A00"],"disco":["Disco","6C3CA5","4A2787","FFFFFF","F6A6DC","35156B"],"geode":["Geode","DFD7FA","CABEF0","35206E","5B32B8","FFFFFF"],"jelly":["Jelly","FFE2EC","FBC9DA","7E1B42","B52A5C","FFFFFF"]},"sun":{"magma":["Magma","773142","5A2030","FFFFFF","FFC24D","4E1220"],"flare":["Solar Flare","342E6D","1C1848","FFFFFF","FFA23F","2A1246"],"golddisco":["Gold Disco","6738A0","482585","FFFFFF","FFD766","3A1268"],"egg":["Fried Egg","FFB99E","F7A184","6B2412","AE3A1B","FFFFFF"],"clockwork":["Clockwork","367169","265A53","FFFFFF","F2CB7E","15413B"]}}[set], place = set === "weather" ? "skin" : "skin." + set;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const read = (k, or) => { try { return localStorage.getItem("optional." + k) ?? or } catch { return or } };
  const keep = (k, v) => { try { localStorage.setItem("optional." + k, v) } catch {} };
  root.classList.add("js");

  let skin = skins[read(place)] ? read(place) : body.dataset.skin;
  function wear(name, save) {
    skin = name;
    const [, a, b, x, btn, lab] = skins[name], dark = ["arcade", "candycane", "ivory", "palace", "moonrock", "disco", "magma", "flare", "golddisco", "clockwork"].includes(name);
    const set = (k, v) => root.style.setProperty(k, v);
    set("--a", "#" + a); set("--b", "#" + b); set("--x", "#" + x); set("--btn", "#" + btn); set("--lab", "#" + lab);
    set("--cell", dark ? "rgba(0,0,0,.2)" : "rgba(255,255,255,.36)");
    root.style.colorScheme = dark ? "dark" : "light";
    root.classList.toggle("arcadeish", dark);
    document.querySelector('meta[name="theme-color"]').content = "#" + a;
    document.querySelectorAll("[data-m]").forEach(i => { const src = `${up}img/${name}_${i.dataset.m}.avif`; if (i.getAttribute("src") !== src) i.src = src });
    document.querySelectorAll("[data-screen]").forEach(i => { i.src = `${up}img/screen_${name}.jpg` });
    document.querySelectorAll("[data-wear]").forEach(i => i.setAttribute("aria-pressed", i.dataset.wear === name));
    document.querySelectorAll("[data-skin-name]").forEach(i => { i.textContent = skins[name][0] });
    if (save) keep(place, name);
  }
  wear(skin);

  const sheet = document.querySelector("dialog.sheet");
  document.addEventListener("click", e => {
    const one = e.target.closest("[data-wear]");
    if (one) wear(one.dataset.wear, true);
    if (e.target.closest("[data-next]")) { const all = Object.keys(skins); wear(all[(all.indexOf(skin) + 1) % all.length], true) }
    if (e.target.closest(".pick")) sheet.showModal();
    if (e.target === sheet || e.target.closest("[data-close]")) sheet.close();
  });

  // Switches
  const on = { birds: read("birds", "on") === "on", move: read("move", "on") === "on", drift: read("drift", "on") === "on" };
  function apply() { root.classList.toggle("still", !on.drift); if (!on.move) document.querySelectorAll("[data-deep]").forEach(e => { e.style.transform = "" }) }
  document.querySelectorAll("[data-switch]").forEach(i => {
    i.checked = on[i.dataset.switch];
    i.addEventListener("change", () => { on[i.dataset.switch] = i.checked; keep(i.dataset.switch, i.checked ? "on" : "off"); apply(); if (i.dataset.switch === "birds" && i.checked) fly() });
  });
  apply();

  function fly() {
    if (!on.birds || calm.matches || document.hidden) return;
    const b = new Image(); b.alt = ""; b.className = "bird"; b.src = `${up}img/${skin}_${{ moon: "shooting-star", sun: "cloud" }[set] ?? "bird"}.avif`;
    b.style.top = 14 + Math.random() * 40 + "vh"; b.style.setProperty("--dy", (Math.random() * 24 - 14) + "vh"); b.style.animationDuration = 11 + Math.random() * 6 + "s";
    b.addEventListener("animationend", () => b.remove()); body.append(b);
  }
  setTimeout(fly, 5000); setInterval(fly, 38000);

  // Near things move more than far ones.
  const deep = [...document.querySelectorAll("[data-deep]")];
  if (deep.length && matchMedia("(hover: hover)").matches) addEventListener("pointermove", e => {
    if (!on.move || calm.matches) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    for (const d of deep) d.style.transform = `translate(${-x * d.dataset.deep}px, ${-y * d.dataset.deep}px)`;
  }, { passive: true });

  // Views
  const tabs = [...document.querySelectorAll(".tabs [role=tab]")];
  function open(tab, focus) {
    for (const t of tabs) { const is = t === tab; t.setAttribute("aria-selected", is); t.tabIndex = is ? 0 : -1; document.getElementById(t.getAttribute("aria-controls")).hidden = !is }
    if (focus) tab.focus();
    const row = tab.parentElement; row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + 46, behavior: "smooth" });
  }
  tabs.forEach((t, i) => { t.addEventListener("click", () => open(t)); t.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); open(tabs[(i + d + tabs.length) % tabs.length], true) } }) });
  if (tabs[0]) open(tabs[0]);
})();
