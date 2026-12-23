// Builds the whole site into the folder "site".  Run:  node build.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { config, apps, skins, moonSkins, sunSkins } from "./config.mjs";
import { legal, date } from "./legal.mjs";
import { legal as moonLegal, date as moonDate } from "./legal-moon.mjs";
import { legal as sunLegal, date as sunDate } from "./legal-sun.mjs";

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, "site");
const mark = (h = "") => `<svg viewBox="0 0 100 165" aria-hidden="true"${h}><path d="M23 44a27 27 0 1 1 44 21.5C58.5 72.2 50 79 50 94" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round"/><circle cx="50" cy="133" r="13" fill="var(--btn)"/></svg>`;
// Behind words the colours are a little closer together than in the app, so small text stays easy to read.
export const isDark = k => ["arcade", "candycane", "ivory", "palace", "moonrock", "disco", "magma", "flare", "golddisco", "clockwork"].includes(k);
const sets = { weather: skins, moon: moonSkins, sun: sunSkins };
// The piece each app shows its skins with.
const face = { weather: "clear-day", moon: "phase-full", sun: "sun" }, usual = { weather: "toybox", moon: "moonrock", sun: "magma" };
const mix = (a, b, m) => [0, 2, 4].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * m + parseInt(b.slice(i, i + 2), 16) * (1 - m)).toString(16).padStart(2, "0")).join("").toUpperCase();
const tone = k => { const own = moonSkins[k] ?? sunSkins[k]; if (own) { const [, a, b] = own; return isDark(k) ? [mix(a, b, .4), b] : [a, mix(a, b, .5)] } const [, a, b] = skins[k]; return isDark(k) ? [a, mix(a, b, .6)] : [mix(a, b, .6), b] };
const pages = [];
const page = (path, title, about, body, o = {}) => pages.push({ path, title, about, body, ...o });

const contact = config.email
  ? `write to <a href="mailto:${config.email}">${config.email}</a>`
  : `<a href="${config.questions}">open a question on GitHub</a>. You need a free GitHub account for that, and everyone can read what you write there, so please leave out anything private`;
const who = config.developer ? `${config.developer}${config.country ? `, ${config.country}` : ""}` : "the developer, who is named on each app's page in the App Store";

const sheet = set => `<dialog class="sheet" aria-labelledby="pick-title"><h2 id="pick-title">Pick a skin</h2><p class="note">${set === "weather" ? "This site wears the same twelve skins as ?weather" : `These pages wear the same five skins as ?${set}`}. Now wearing: <b data-skin-name></b>.</p>${suns(set)}<div class="row" style="padding:0 18px 8px"><button class="btn" data-close>Done</button></div></dialog>`;
function suns(set = "weather") {
  return `<div class="suns"${set !== "weather" ? ' style="grid-template-columns:repeat(5,minmax(0,1fr))"' : ""}>${Object.entries(sets[set]).map(([k, s]) => `<button data-wear="${k}" aria-label="${s[0]}" title="${s[0]}" style="--sa:#${s[1]};--sb:#${s[2]}"><img src="UPimg/${k}_${face[set]}.avif" alt="" width="80" height="80" loading="lazy"></button>`).join("")}</div>`;
}
const m = (name, size = 320, o = "") => `<img data-m="${name}" src="UPimg/SKIN_${name}.avif" alt="" width="${size}" height="${size}" ${o}>`;
const fl = (name, w, pos, deep, more = "") => `<div class="fl" style="width:${w};${pos}"><div data-deep="${deep}">${m(name)}</div></div>`;
const phone = (o = {}) => `<div class="phone"><img class="scr" ${o.src ? `src="UPimg/${o.src}.jpg"` : `data-screen src="UPimg/screen_SKIN.jpg"`} alt="${o.alt ?? "?weather on an iPhone, with the temperature built from the skin's own 3D pieces"}" width="600" height="1304"${o.lazy ? ' loading="lazy"' : ""}><img class="frm" src="UPimg/frame.avif" alt="" width="686" height="1400"${o.lazy ? ' loading="lazy"' : ""}></div>`;
const get = a => a.store ? `<a class="btn" href="${a.store}">Get it on the App Store</a>` : `<span class="btn soft" style="cursor:default">${a.status}</span>`;
const weather = apps[0], moon = apps[1], sun = apps[2];
// ?moon and ?sun in their usual skins, for the pages that wear the skins of ?weather.
const mm = (name, size = 320, skin = "moonrock") => `<img src="UPimg/${skin}_${name}.avif" alt="" width="${size}" height="${size}" loading="lazy">`;
const flm = (name, w, pos, deep, skin) => `<div class="fl" style="width:${w};${pos}"><div data-deep="${deep}">${mm(name, 320, skin)}</div></div>`;

// MARK: Home

page("index.html", "The ? apps", "Small, good-looking apps where the extras are up to you. The question mark means optional.", `
<section class="hero"><div class="w split">
  <div class="stack"><h1>The question mark means optional.</h1>
    <p class="lead">We make small, good-looking apps for everyday things. The useful part always works. How it looks, sounds and moves is up to you.</p>
    <div class="row" style="padding-top:10px"><a class="btn" href="weather/">Meet ?weather</a><a class="btn" href="moon/">Meet ?moon</a><a class="btn" href="sun/">Meet ?sun</a><a class="btn soft" href="#try">Try being optional</a></div></div>
  <div class="mark"><div data-deep="14" style="position:absolute;inset:0"><svg viewBox="0 0 200 330" aria-hidden="true"><path d="M46 88a54 54 0 1 1 88 43C117 144.4 100 158 100 188" fill="none" stroke="currentColor" stroke-width="42" stroke-linecap="round"/></svg><button data-next aria-label="Next skin" title="Tap for another skin">${m("clear-day", 560)}</button></div></div>
</div></section>

<section id="try"><div class="w split">
  <div class="stack"><h2>Try it on this page</h2>
    <p class="lead">This site follows its own rule. Switch things off, or give it another skin. It stays that way when you come back.</p>
    <p>That is how every ? app is meant to feel. You shouldn't have to live with an effect because somebody else liked it, and you shouldn't have to dig for the switch either.</p></div>
  <div class="cell switches">
    <label class="sw">${m("bird", 88)}<span><b>Birds</b><small>One passes by now and then</small></span><input type="checkbox" role="switch" data-switch="birds" checked></label>
    <label class="sw">${m("mini-cloud-1", 88)}<span><b>Floating things</b><small>Pieces that hover next to the pictures</small></span><input type="checkbox" role="switch" data-switch="drift" checked></label>
    <label class="sw mouse">${m("paper-plane", 88)}<span><b>Move with the pointer</b><small>Things lean a little as you move the mouse</small></span><input type="checkbox" role="switch" data-switch="move" checked></label>
    <div class="sw" style="cursor:default;padding-bottom:4px"><span><b>Skin</b><small>Wearing <span data-skin-name>Toybox</span></small></span></div>${suns()}
  </div></div></section>

<section id="apps"><div class="w split flip">
  <div class="around">${phone({ lazy: true })}${fl("balloon", "30%", "left:0;top:12%", 26)}${fl("raindrop", "19%", "right:4%;top:34%", 40)}${fl("star", "20%", "left:3%;bottom:22%", 34)}${fl("island", "34%", "right:-2%;bottom:8%", 22)}</div>
  <div class="stack"><h2>?weather</h2><p class="lead">The weather, built out of little things. Every number, cloud and gust of wind is a 3D piece you can turn with your finger.</p>
    <p>Eight views from temperature to moonlight, twelve skins, widgets for your Home Screen, and a waterfall that only runs when it should. For iPhone and iPad.</p>
    <div class="row" style="padding-top:8px"><a class="btn" href="weather/">See the app</a><a class="btn soft" href="weather/skins.html">All twelve skins</a></div></div>
</div></section>

<section><div class="w split">
  <div class="stack"><h2>?moon</h2><p class="lead">The moon, right where it really is. See it cross your sky, minute by minute, and find it with your camera.</p>
    <p>When it rises and sets, how much of it is lit, the next eclipse and whether you can see it from where you are. In moon rock, cheese or disco mirrors. For iPhone and iPad.</p>
    <div class="row" style="padding-top:8px"><a class="btn" href="moon/">See the app</a><a class="btn soft" href="moon/skins.html">All five skins</a></div></div>
  <div class="around">${phone({ src: "screen_moonrock", lazy: true, alt: "?moon on an iPhone, with the moon on its path over the horizon" })}${flm("phase-full", "34%", "right:-2%;top:10%", 26)}${flm("rocket", "24%", "left:1%;top:20%", 40)}${flm("star", "18%", "right:4%;bottom:26%", 34)}${flm("telescope", "30%", "left:-1%;bottom:8%", 22)}</div>
</div></section>

<section><div class="w split flip">
  <div class="around">${phone({ src: "screen_magma", lazy: true, alt: "?sun on an iPhone, with a 3D sundial and its long shadow" })}${flm("sun", "36%", "left:-2%;top:10%", 26, "magma")}${flm("sunflower", "22%", "right:1%;top:20%", 40, "magma")}${flm("cloud", "20%", "left:3%;bottom:26%", 34, "magma")}${flm("sunglasses", "30%", "right:-1%;bottom:8%", 22, "magma")}</div>
  <div class="stack"><h2>?sun</h2><p class="lead">A tiny sundial for the real sun. The light on your screen comes from where the sun really is, so turn around and the shadow turns too.</p>
    <p>Sunrise and sunset, the seasons, the next eclipse and whether you can see it from where you are. In lava, gold mirrors or fried egg. For iPhone and iPad.</p>
    <div class="row" style="padding-top:8px"><a class="btn" href="sun/">See the app</a><a class="btn soft" href="sun/skins.html">All five skins</a></div></div>
</div></section>

<section><div class="w"><div class="blank split" style="align-items:center">
  <div class="stack"><h2>?next</h2><p class="lead">More apps with a question mark are planned. Each one will get its own corner here once it is real enough to show.</p></div>
  <p>Until then there is nothing to sign up for and no countdown to watch. If you'd like to know why the apps are called what they're called, read <a href="about.html">what the question mark is about</a>.</p>
</div></div></section>`);

// MARK: About

page("about.html", "What the ? is about", "Why our apps start with a question mark, and what you can expect from each of them.", `
<div class="w head"><h1>What the ? is about</h1><p class="lead">In several programming languages, a question mark behind something means it may be there or it may not, and both are fine. We put it in front of our apps for the same reason.</p></div>
<section><div class="w split"><div class="cell stack"><h2>The useful part comes first</h2><p>A weather app has to tell you the weather. That part is never optional, never hidden behind a payment, and never waits for an animation. Everything around it is where we have fun, and where you get to decide.</p></div>
<div>${m("partly-cloudy-day", 560, 'style="width:min(80%,400px);margin:auto"')}</div></div></section>
<section><div class="w doc"><div><h2 style="position:sticky;top:110px">What to expect from every ? app</h2></div><div class="cell">
<section><h2>You can switch the extras off</h2><p>Sounds, movement, visitors in the sky: if it isn't needed to do the job, there's a switch for it. In ?weather each of the thirty kinds of sound has a switch of its own.</p></section>
<section><h2>Free means useful</h2><p>The free version is a whole app, not a demo with a timer. Paying gets you more looks and nice extras. It doesn't buy back things we took away.</p></section>
<section><h2>Your business stays yours</h2><p>There are no accounts, no ads and no tracking in our apps. What an app needs to remember, it keeps on your device. When something does have to leave it, such as a position to get a forecast, the privacy policy says what, where to and why.</p></section>
<section><h2>It feels made, not generated</h2><p>Numbers aren't set in a font but built from the same pieces as the clouds next to them. A skin changes the material of everything, not only the background colour.</p></section>
<section><h2>It is for everybody</h2><p>If your device is set to reduce motion, the apps calm down by themselves. Labels are there for VoiceOver, and nothing depends on seeing a colour or hearing a sound.</p></section>
</div></div></section>
<section><div class="w stack"><h2>So how do you say it?</h2><p class="lead">“Weather” is fine. “Optional weather” if you want to be correct. A slightly raised eyebrow also works.</p><div class="row" style="padding-top:8px"><a class="btn" href="weather/">See ?weather</a><a class="btn" href="moon/">See ?moon</a><a class="btn" href="sun/">See ?sun</a><a class="btn soft" href="support.html">Ask us something</a></div></div></section>`);

// MARK: ?weather

const topics = [
  ["Temperature", "partly-cloudy-day", "thermometer", "The sky on top, the number below", "What it's doing outside, and how warm that is, in pieces you can turn. Under it is a line for the day, with a fainter one behind it for how warm it feels.", [["Temperature", "15°"], ["Feels like", "13°"], ["High / low", "18° / 10°"]]],
  ["Rain", "mountain", "raindrop", "A mountain that fills up", "The wetter the day, the more water runs down the mountain into the basin. On dry days it goes quiet. When it's cold enough the view is about snow, and it snows on the peak.", [["Chance", "97%"], ["Amount", "1.9 mm"], ["Whole day", "9 mm"]]],
  ["Clouds", "cloud-cover", "cloud-cover", "How much sky is left", "The more of the sky is covered, the more clouds close in.", [["Cloud cover", "46%"], ["Sky", "Partly cloudy"]]],
  ["Wind", "wind-vane", "wind-vane", "A vane that is also a compass", "Turn yourself and the letters turn with you, so the arrow always points where the wind is really going. Your iPhone taps you when you face straight along it.", [["Speed", "35 mph"], ["Gusts", "54 mph"], ["Blowing", "South to north"]]],
  ["Humidity", "humidity-jar", "humidity-jar", "Water in a jar", "The jar is as full as the air is damp. The dew point is there too, which tells you better than a percentage whether it will feel sticky.", [["Humidity", "72%"], ["Dew point", "10°"]]],
  ["Sun", "uv-dial", "uv-dial", "Strength, and length of day", "One dial for the UV index. Tap sunrise, sunset or daylight, and it turns into the path of the sun over your place.", [["UV index", "3"], ["Sunrise", "07:51"], ["Sunset", "17:18"], ["Daylight", "9h 27m"]]],
  ["Moon", "moon-phase-12", "moon-phase-12", "Tonight's moon", "The real phase, right for your half of the world, with the date of the next full moon.", [["Lit up", "98%"], ["Phase", "Waxing gibbous"], ["Next full moon", "Thu 24 Dec"]]],
  ["Pressure", "pressure-gauge", "pressure-gauge", "Is the weather about to turn?", "The number matters less than where it's heading, so you also see if it is rising, falling or steady.", [["Pressure", "1017 hPa"], ["Trend", "Rising"]]],
];

page("weather/index.html", "?weather", "A weather app for iPhone and iPad with 3D models you can turn, twelve skins, widgets and no tracking.", `
<section class="hero"><div class="w split">
  <div class="stack"><h1>Weather you can almost touch.</h1><p class="lead">?weather builds the forecast out of 3D pieces. Bricks, petals, gemstones or doughnuts: you choose what your weather is made of.</p>
  <div class="row" style="padding-top:10px">${get(weather)}<button class="btn soft pick-text" data-next>Another skin</button></div><p class="note">For iPhone and iPad with iOS or iPadOS 27.2 or later. Free with one skin.</p></div>
  <div class="around">${phone()}${fl("mini-cloud-1", "36%", "right:-3%;top:9%", 34)}${fl("balloon", "29%", "left:-1%;top:16%", 24)}${fl("star", "19%", "left:3%;top:56%", 44)}${fl("raindrop", "20%", "right:0;top:63%", 38)}</div>
</div></section>

<section id="views"><div class="w"><div class="stack"><h2>Eight ways to look at a day</h2><p class="lead">Tap a place and its weather flies out of the list. Then tap or swipe through the views. Give them a go:</p></div>
  <div class="tabs" role="tablist" aria-label="Views" style="margin-top:24px">${topics.map((t, i) => `<button role="tab" id="t${i}" aria-controls="v${i}">${m(t[2], 104)}${t[0]}</button>`).join("")}</div>
  ${topics.map((t, i) => `<div class="view" role="tabpanel" id="v${i}" aria-labelledby="t${i}"><div class="pic">${m(t[1], 560, i ? 'loading="lazy"' : "")}</div><div class="stack"><h3 style="font-size:clamp(1.6rem,3vw,2.2rem)">${t[3]}</h3><p>${t[4]}</p><ul class="vals">${t[5].map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join("")}</ul><p class="note">Example values</p></div></div>`).join("")}
  <p style="margin-top:28px"><a href="guide.html">Read what everything in these views means</a></p></div></section>

<section><div class="w split"><div class="around">${phone({ src: "screen_list", lazy: true, alt: "The list of places in the Aurora skin: Lisbon, New York, Tokyo and Sydney" })}</div>
  <div class="stack"><h2>All your places in one list</h2><p class="lead">The place you're in comes first, with the next hours right there. The others follow, each with its local time.</p><p>Search for any town in the world to add it. Drag to change the order, swipe to delete. And if you only ever care about one place, let the app open with it.</p></div></div></section>

<section><div class="w split flip"><div class="widgets"><div><img src="UPimg/widget_large.avif" alt="Large widget with the weather in Lisbon, the next hours and the week" width="686" height="720" loading="lazy"><img src="UPimg/widget_forecast.avif" alt="Medium widget with the week in New York" width="720" height="336" loading="lazy"></div><div><img src="UPimg/widget_moon.avif" alt="Small widget with tonight's moon" width="400" height="400" loading="lazy"><img src="UPimg/widget_small.avif" alt="Small widget with the weather in Sydney" width="400" height="400" loading="lazy"><img src="UPimg/widget_snow.avif" alt="Small widget with snow in New York" width="400" height="400" loading="lazy"></div></div>
  <div class="stack"><h2>On your Home Screen too</h2><p class="lead">Three widgets, Current, Forecast and Moon, all wearing the skin you picked.</p><p>Each widget can show a different place. They fetch new forecasts by themselves, so they stay up to date when you haven't opened the app for a while. Widgets are part of <a href="pro.html" style="white-space:nowrap">?weather Pro</a>.</p></div></div></section>

<section><div class="w split"><div class="stack"><h2>It has a sound of its own</h2><p class="lead">A soft gust when you open a place. Water when the mountain is running. A bird, sometimes.</p><p>The sounds are quiet on purpose. They mix with your music, they respect silent mode, and thirty separate switches let you keep the chirping and lose the wind, or the other way round.</p></div>
  <div class="cell stack"><h3>All optional</h3><p>Sound effects, birds and stars, movement with your phone, your location, the app icon that matches your skin, and the four units that people disagree about: temperature, wind, rain and pressure.</p><h3>Never optional</h3><p>Your privacy. There is no account, no advertising and no tracking, and we never receive your location. <a href="privacy.html">The privacy policy</a> is written to be read.</p></div></div></section>

<section><div class="w stack"><h2>Where the weather comes from</h2><p class="lead">Forecasts come from Apple Weather, the same service that is behind the Weather app on your iPhone.</p><p style="max-width:44em">?weather asks for the next 24 hours and the next 7 days. When you open the app, anything older than ten minutes is fetched again. Apple lists <a href="https://developer.apple.com/weatherkit/data-source-attribution/">the sources behind its data</a>. Apple Weather is a trademark of Apple Inc.</p><div class="row" style="padding-top:12px"><a class="btn" href="skins.html">Look at the skins</a><a class="btn soft" href="help.html">Questions and answers</a></div></div></section>`, { app: weather });

page("weather/skins.html", "Skins for ?weather", "All twelve skins of ?weather, each with its own models, numbers, colours, birds and app icon.", `
<div class="w head"><h1>Twelve skins</h1><p class="lead">A skin isn't a wallpaper. Each one has its own sun, clouds, mountain, wind vane, moon and set of numbers, plus a bird, a colour scheme and an app icon to match. Pick one for free when you start, and look around in all the others. Tap “Wear it” to dress this site too.</p></div>
<div style="padding-bottom:0">${Object.entries(skins).map(([k, s], i) => `<section class="band" id="${k}" style="--sa:#${tone(k)[0]};--sb:#${tone(k)[1]};--sx:#${s[3]};--sbtn:#${s[4]};--slab:#${s[5]}"><div class="w split"><div class="trio">${["partly-cloudy-day", ["wind-vane", "mountain", "moon-phase-12"][i % 3], ["balloon", "island", "bird"][i % 3]].map(n => `<img src="UPimg/${k}_${n}.avif" alt="" width="560" height="560"${i > 1 ? ' loading="lazy"' : ""}>`).join("")}</div><div class="stack"><h2>${s[0]}</h2><p class="lead">${s[6]}</p><button class="btn" data-wear="${k}">Wear it</button></div></div></section>`).join("")}</div>
<section><div class="w stack"><h2>Can't choose?</h2><p class="lead">With <a href="pro.html" style="white-space:nowrap">?weather Pro</a> you don't have to. Switch as often as you like, and the app icon and widgets change along.</p></div></section>`, { app: weather });

page("weather/pro.html", "?weather Pro", "What is free in ?weather, what Pro adds, what it costs and how to cancel.", `
<div class="w head"><h1>Free, or all twelve</h1><p class="lead">The weather itself is free: every place, every view, every sound. Pro is for people who like to change their mind.</p></div>
<section><div class="w split"><div class="cell"><table><thead><tr><th><span class="note">What you get</span></th><th>Free</th><th>Pro</th></tr></thead><tbody>
${[["Your location and as many places as you like", "Yes", "Yes"], ["All eight views, 24 hours and 7 days", "Yes", "Yes"], ["Sounds, birds, stars and movement", "Yes", "Yes"], ["Looking around in every skin", "Yes", "Yes"], ["Skins you can use", "1", "12"], ["App icons that match your skin", "1", "12"], ["Current, Forecast and Moon widgets", "–", "Yes"], ["Ads or tracking", "None", "None"]].map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td><b>${r[2]}</b></td></tr>`).join("")}</tbody></table></div>
<div class="stack"><p class="price">£14.99</p><p class="lead">for a whole year. That's about £1.25 a month.</p><p>This is the price in the United Kingdom. The app always shows the price for your country before you pay.</p><p class="note">Pro is a subscription that renews every year until you cancel. You buy it inside the app, with your Apple Account.</p></div></div></section>
<section><div class="w"><h2 style="margin-bottom:20px">Before you decide</h2><div class="cell">${qa([
  ["How does the renewal work?", "Your Apple Account is charged when you confirm, and again within the last 24 hours of each year at the price that applies then. If you cancel at least 24 hours before the year ends, nothing more is charged. Apple tells you about price changes and asks you to agree first where that is needed."],
  ["How do I cancel?", "Open the Settings app of your device, tap your name, then Subscriptions, then ?weather. You'll also find it in ?weather itself, under Settings, Pro subscription. You keep Pro until the end of the year you paid for."],
  ["What happens to my skin when Pro ends?", "You keep the one you're using. Your places, settings and records stay as they are. Widgets go back to a locked look, and the other skins can be looked at but not used."],
  ["I have more than one device. Do I pay twice?", "No. Use the same Apple Account and choose Restore on the Pro page of the other device."],
  ["Can I get my money back?", `Apple handles payments, so Apple decides about refunds. Ask at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. The rights you have by law, such as a right to withdraw, stay the same.`],
  ["Can I pay once instead?", "Not at the moment. There is one plan, and it's for a year."]])}</div></div></section>`, { app: weather });

function qa(list) { return list.map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`).join("") }
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const doc = (parts) => `<section><div class="w doc"><nav class="toc" aria-label="On this page" style="display:block"><ol>${parts.map(p => `<li><a href="#${slug(p[0])}">${p[0]}</a></li>`).join("")}</ol></nav><div class="cell">${parts.map(p => `<section id="${slug(p[0])}"><h2>${p[0]}</h2>${p[1]}</section>`).join("")}</div></div></section>`;

page("weather/guide.html", "A guide to ?weather", "What every view, value, switch and widget in ?weather does.", `
<div class="w head"><h1>The guide</h1><p class="lead">You can use ?weather without reading a word of this. But if you ever wondered what a dew point is, or how to silence one bird, it's here.</p></div>` + doc([
  ["Getting started", `<p>The first time you open the app you choose a skin. Swipe through them, tap one to have a closer look, and confirm the one you like. Then the app asks if it may use your location. Say yes to see the weather where you are, or no and search for places yourself. Both work fine.</p>`],
  ["Your places", `<p>The list starts with the place you're in, if you share your location. It has room for the next hours. All other places follow with their local time, the weather, and the highest and lowest temperature of the day.</p><ul><li><b>Add:</b> tap the magnifying glass at the top and type a name.</li><li><b>Change the order:</b> touch and hold a place, then drag it.</li><li><b>Delete:</b> swipe a place to the left.</li><li><b>Refresh:</b> pull the list down.</li><li><b>°C or °F:</b> use the switch at the top right.</li></ul>`],
  ["Inside a place", `<p>Tap a place and its weather flies out of the list. At the top are eight small models, one for each view. Tap them, or swipe the large model to the side.</p><p>Drag the model to turn it, or give it a tap. Below it are the values. Tap one to see it in the chart. The slider at the bottom moves through the hours, and the model changes along with it. Switch from Day to Week to see seven days instead of 24 hours.</p>`],
  ["Temperature", `<p><b>Temperature</b> is what a thermometer in the shade would show. <b>Feels like</b> also counts wind and damp air, which can make a big difference. In the chart the two lines sit behind each other, so you can see when they drift apart.</p>`],
  ["Rain and snow", `<p><b>Chance</b> is how likely it is to rain in that hour. <b>Amount</b> is how much would fall. A high chance of a small amount is a drizzle; a low chance of a large amount may be a shower that misses you. <b>Whole day</b> adds everything up. The water on the mountain follows the day's total. If it's going to be snow, the view changes its name and the mountain turns white.</p>`],
  ["Clouds", `<p><b>Cloud cover</b> is the share of the sky that's covered. At 0% there's nothing between you and the blue, at 100% you won't see any of it.</p>`],
  ["Wind", `<p><b>Speed</b> is the steady wind, <b>gusts</b> are the short pushes on top. Gusts are what takes your umbrella. <b>Blowing</b> gives both ends, for example “south to north”, because a “south wind” confuses nearly everyone.</p><p>On an iPhone this view is a compass. Hold your phone flat and turn around: the letters stay with the real directions, and the arrow points where the wind goes. When you face along it, you feel a small tap.</p>`],
  ["Humidity", `<p><b>Humidity</b> says how full of water the air is compared with the most it can hold, and warm air can hold more. That's why the same percentage feels different in July. The <b>dew point</b> doesn't have that problem. Below about 13° the air feels dry and pleasant, above about 18° it starts to feel sticky.</p>`],
  ["Sun", `<p>The <b>UV index</b> tells you how quickly the sun can harm your skin. From 3 upwards, the World Health Organization advises protection. Tap <b>sunrise</b>, <b>sunset</b> or <b>daylight</b> to see the sun's path. In places where the sun doesn't rise or set that day, the app says so.</p>`],
  ["Moon", `<p><b>Lit up</b> is how much of the side facing us is bright. You also see the name of the <b>phase</b> and the date of the <b>next full moon</b>. South of the equator the moon appears the other way round, and so does the model.</p>`],
  ["Pressure", `<p>Watch the <b>trend</b> more than the number. Falling pressure often comes before wind and rain, rising pressure before calmer weather.</p>`],
  ["Skins", `<p>Go to Settings and swipe through the row of skins. Tap one to see it full size. You can use one skin for free and all twelve with <a href="pro.html">Pro</a>. The app icon follows your skin. iOS shows a short message each time an icon changes, and apps can't switch that off.</p>`],
  ["Widgets", `<p>Widgets are part of Pro. Touch and hold an empty spot on your Home Screen, tap Edit, then Add Widget, and look for ?weather.</p><ul><li><b>Current</b> in small, medium and large: the weather now, with more hours and days the larger it gets.</li><li><b>Forecast</b> in small and medium: the days ahead.</li><li><b>Moon</b> in small: tonight's moon and how much of it is lit.</li></ul><p>To choose the place, touch and hold the widget and tap Edit Widget. iOS decides when a widget may refresh, so it can be a little behind the app.</p>`],
  ["Sounds", `<p>In Settings, Sound effects, you can turn everything off at once or go through the list: buttons and models, opening and closing, switching views, wind, rain and snow, birds and sky, and the start page. That's thirty switches in total. The sounds follow the silent mode of your iPhone and play along with music.</p>`],
  ["Other settings", `<ul><li><b>Default view:</b> open the app with the list, with your location or with one place.</li><li><b>Units:</b> °C or °F; mph, km/h, m/s or knots; millimetres or inches; hPa or inHg.</li><li><b>Birds and stars:</b> visitors in the background, and stars at night.</li><li><b>Move with phone:</b> models lean when you tilt your device.</li></ul>`],
  ["Your weather records", `<p>Settings also keeps a small scrapbook: the hottest, coldest, windiest and sunniest you've been in, how many towns you've visited with the app, and since when. It only counts places where you really were, and it lives on your device alone.</p>`],
  ["Moving less", `<p>If Reduce Motion is on in the settings of your device, the app leaves out the flying and floating by itself.</p>`],
]), { app: weather });

page("weather/help.html", "Help with ?weather", "Questions and answers about ?weather: forecasts, location, widgets, Pro and more.", `
<div class="w head"><h1>Questions and answers</h1><p class="lead">Can't find yours? <a href="../support.html">Ask us</a>, or look in <a href="guide.html">the guide</a> to see how everything works.</p></div>
${[["The forecast", [
  ["The forecast is wrong. What can I do?", "Sorry about that. Forecasts are calculated guesses, and local showers are the hardest to guess. ?weather shows what Apple Weather provides and can't correct it. Pull down the list to make sure you have the latest one."],
  ["Why does another app say something else?", "Weather services use different models and measuring stations. A degree or two is normal. If only the wind or rain differs, check the units first."],
  ["The forecast doesn't load", "Check that you're online, then pull down the list. If other apps work and this one doesn't, Apple's weather service may be having a break. The app keeps showing the last forecast it has."],
  ["Does it warn me about storms?", "No. ?weather doesn't give official warnings. Follow your national weather service when it matters."]]],
 ["Places and location", [
  ["The app can't find where I am", "Open the Settings app of your device, go to Privacy &amp; Security, Location Services, ?weather, and choose While Using the App. Turn on Precise Location if the town is wrong."],
  ["Do I have to share my location?", "No. Search for your town and add it. Everything works the same, except your weather records, which only count where you really were."],
  ["Can the app open with one place?", "Yes. In Settings, choose Default view and pick your location or any place from your list."],
  ["How many places can I add?", "As many as you like."]]],
 ["Looks and sounds", [
  ["Can I change the skin I chose?", "You can look at all skins at any time. Using a different one than your free one needs Pro."],
  ["Why does iOS tell me that the icon has changed?", "The icon follows your skin, and iOS announces that every time. Apps can't turn this message off."],
  ["I can't hear anything", "Turn off silent mode, turn up the volume while the app is open, and check Settings, Sound effects."],
  ["It moves too much for me", "Turn off Move with phone and Birds and stars in the app's settings. Reduce Motion in the settings of your device calms everything down."],
  ["The compass points the wrong way", "Move away from magnets and metal, such as a car or a magnetic case, and wave your phone in a figure eight."]]],
 ["Widgets and Pro", [
  ["My widget shows a lock", "Widgets are part of Pro. If you have Pro, open the app once so the widget hears about it. On a new device, choose Restore on the Pro page first."],
  ["My widget is behind", "iOS decides how often widgets may refresh, to save your battery. Opening the app gives them the newest forecast."],
  ["I paid, but Pro is still locked", "Open Settings, then the Pro page, and choose Restore. Make sure you're signed in to the App Store with the account you paid with."],
  ["How do I cancel or get a refund?", `<a href="pro.html">The page about Pro</a> explains both.`]]],
 ["Your data", [
  ["Do you know where I am?", `No. Your device asks Apple for the forecast, with your position rounded to about a kilometre, and for the name of the town you're in. None of it comes to us. <a href="privacy.html">The privacy policy</a> has all the details.`],
  ["How do I delete my data?", "Delete the app. Your places, settings and records only exist on your device, and in its backup if you make one."]]],
].map(([t, l]) => `<section style="padding-block:0 34px"><div class="w"><h2 style="font-size:1.7rem;margin-bottom:14px">${t}</h2><div class="cell">${qa(l)}</div></div></section>`).join("")}`, { app: weather });

// MARK: Legal pages, from the app's own texts

const ask = `<p>${config.email ? "W" + contact.slice(1) : `You can ${contact}`}. You can also use <a href="../support.html">the support page</a>.</p>`;
const legalParts = (text, k, name) => text[k].parts.map(([t, w]) => [t, t === "Contact" ? `<p>${k === "privacy" ? "Do you have a question about your privacy?" : "Do you have a question or a complaint?"}</p>${ask}` : t === "Who we are" && config.developer ? `<p>“We” means ${who}. This policy is about the ${name} app on iPhone and iPad.</p>` : w.map(p => `<p>${p}</p>`).join("")]);
for (const [app, text, day] of [[weather, legal, date], [moon, moonLegal, moonDate], [sun, sunLegal, sunDate]]) {
  page(`${app.folder}/privacy.html`, `Privacy Policy for ${app.name}`, `What ${app.name} does with your data: no accounts, no ads, no analytics, no tracking.`, `<div class="w head"><h1>Privacy Policy</h1><p class="lead">${text.privacy.intro}</p><p class="note" style="margin-top:14px">For the app ${app.name}. ${day}. This website has <a href="../privacy.html">a page of its own</a>.</p></div>` + doc(legalParts(text, "privacy", app.name)), { app });
  page(`${app.folder}/terms.html`, `Terms of Service for ${app.name}`, `The agreement between you and us when you use ${app.name}.`, `<div class="w head"><h1>Terms of Service</h1><p class="lead">${text.terms.intro}</p><p class="note" style="margin-top:14px">For the app ${app.name}. ${day}.</p></div>` + doc(legalParts(text, "terms", app.name)), { app });
}

// MARK: ?moon

const moonViews = [
  ["The sky", "phase-full", "moonrise", "Where it is, at any minute", "The line of dots is the moon's path over your horizon today. Drag the time and it runs along, or tap moonrise and moonset to jump there.", [["Phase", "Waxing gibbous"], ["Lit up", "84.6%"], ["Rises", "12:41"], ["Highest", "20:46"]]],
  ["Camera", "telescope", "telescope", "Hold it up and look", "The camera shows the moon where it really is, behind clouds, houses or the ground if it has to be. Turn until you've found it and your iPhone gives you a small tap.", [["Works", "Day and night"], ["Pictures", "Never recorded"]]],
  ["Calendar", "calendar", "calendar", "A month of moons", "Every day with its own little moon, and a dot on the days that matter: new moon, full moon and the two quarters.", [["New moon", "7 January"], ["First quarter", "15 January"], ["Full moon", "22 January"]]],
  ["Events", "supermoon", "supermoon", "Eclipses, supermoons and old names", "What is coming up, when it starts, peaks and ends, and whether you'll see any of it from where you are.", [["Wolf Moon", "22 January 2027"], ["Chinese New Year", "6 February 2027"], ["Lantern Festival", "20 February 2027"]]],
  ["Records", "constellation", "constellation", "Your own moon diary", "How many days you looked at the moon, how many full moons that made, and the nearest and highest it has been. Kept on your device alone.", [["Counts", "The real moon only"], ["Kept", "On your device"]]],
];

page("moon/index.html", "?moon", "A moon app for iPhone and iPad: where the moon is, when it rises and sets, eclipses, widgets and five 3D skins. No tracking.", `
<section class="hero"><div class="w split">
  <div class="stack"><h1>The moon, right where it really is.</h1><p class="lead">?moon shows the moon on its path over your own horizon, now or at any other time. Made of rock, cheese, crystals, jelly or disco mirrors: that part is up to you.</p>
  <div class="row" style="padding-top:10px">${get(moon)}<button class="btn soft pick-text" data-next>Another skin</button></div><p class="note">For iPhone and iPad with iOS or iPadOS 18 or later. Free with one skin.</p></div>
  <div class="around">${phone({ alt: "?moon on an iPhone, with the moon on its path over the horizon" })}${fl("phase-full", "36%", "right:-3%;top:8%", 34)}${fl("rocket", "25%", "left:0;top:18%", 24)}${fl("star", "18%", "left:3%;top:58%", 44)}${fl("telescope", "30%", "right:-1%;top:66%", 38)}</div>
</div></section>

<section id="views"><div class="w"><div class="stack"><h2>Five ways to look up</h2><p class="lead">Even when it's cloudy, or when the moon is on the other side of the earth. Have a look around:</p></div>
  <div class="tabs" role="tablist" aria-label="Views" style="margin-top:24px">${moonViews.map((t, i) => `<button role="tab" id="t${i}" aria-controls="v${i}">${m(t[2], 104)}${t[0]}</button>`).join("")}</div>
  ${moonViews.map((t, i) => `<div class="view" role="tabpanel" id="v${i}" aria-labelledby="t${i}"><div class="pic">${m(t[1], 560, i ? 'loading="lazy"' : "")}</div><div class="stack"><h3 style="font-size:clamp(1.6rem,3vw,2.2rem)">${t[3]}</h3><p>${t[4]}</p><ul class="vals">${t[5].map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join("")}</ul></div></div>`).join("")}
  <p style="margin-top:28px"><a href="guide.html">Read how everything works</a></p></div></section>

<section><div class="w split"><div class="around">${phone({ src: "screen_moon_eclipse", lazy: true, alt: "The page of a total lunar eclipse, with a red moon and the times it starts, peaks and ends" })}</div>
  <div class="stack"><h2>Will I see that eclipse?</h2><p class="lead">A list of eclipses is no use if yours happens below the horizon.</p><p>So ?moon works it out for the place where you are: all of it, a part of it, or nothing this time. Each event has a page of its own with the times, what you'll see and how to watch it safely. One tap shows it in the sky.</p></div></div></section>

<section><div class="w split flip"><div class="widgets"><div><img src="UPimg/moon_widget_large.avif" alt="Large widget with the moon right now, moonset, moonrise, the next full moon and the week" width="686" height="720" loading="lazy"><img src="UPimg/moon_widget_days.avif" alt="Medium widget with the moon on the next seven days" width="720" height="336" loading="lazy"></div><div><img src="UPimg/moon_widget_jar.avif" alt="Small widget with a jar that fills up until the full moon" width="400" height="400" loading="lazy"><img src="UPimg/moon_widget_small.avif" alt="Small widget with the moon right now" width="400" height="400" loading="lazy"><img src="UPimg/moon_widget_week.avif" alt="Small widget with the next three days" width="400" height="400" loading="lazy"></div></div>
  <div class="stack"><h2>A jar full of moon</h2><p class="lead">The Countdown Jar fills up a little every day until the next full moon. There are two more widgets: The Moon, and Days Ahead.</p><p>They work everything out on your device, so they never have to wait for a connection. Widgets wear the skin you picked and are part of <a href="pro.html" style="white-space:nowrap">?moon Pro</a>.</p></div></div></section>

<section><div class="w split"><div class="stack"><h2>Every full moon has a name</h2><p class="lead">Wolf Moon, Worm Moon, Strawberry Moon. People have named them for a long time, and mostly for a good reason.</p><p>Under Culture you'll find those names next to the festivals that follow the moon, such as Chinese New Year, the Lantern Festival and the Mid-Autumn Festival. Everyone can see the list. The stories behind them come with Pro.</p></div>
  <div class="cell stack"><h3>All optional</h3><p>Twenty kinds of sound with a switch each, shooting stars, movement with your phone, your location, the camera, miles or kilometres, and what your moon is made of.</p><h3>Never optional</h3><p>Your privacy. There is no account, no advertising and no tracking, and we never receive your location or what your camera sees. <a href="privacy.html">The privacy policy</a> is written to be read.</p></div></div></section>

<section><div class="w stack"><h2>It needs no signal</h2><p class="lead">The moon keeps to its timetable, so ?moon can work out where it is by itself. On a mountain, at sea or in airplane mode.</p><p style="max-width:44em">Only the name of your town comes from Apple Maps, and that needs a connection. The times are close, but not exact to the second, and hills or houses can hide the moon a little longer.</p><div class="row" style="padding-top:12px"><a class="btn" href="skins.html">Look at the skins</a><a class="btn soft" href="help.html">Questions and answers</a></div></div></section>`, { app: moon });

page("moon/skins.html", "Skins for ?moon", "All five skins of ?moon, each with its own 3D moon, numbers, colours, sounds and app icon.", `
<div class="w head"><h1>Five moons</h1><p class="lead">A skin isn't a wallpaper. Each one has its own moon and numbers, its own pieces around them, a colour scheme, sounds, widgets and an app icon to match. Pick one for free when you start, and look around in all the others. Tap “Wear it” to dress these pages too.</p></div>
<div style="padding-bottom:0">${Object.entries(moonSkins).map(([k, s], i) => `<section class="band" id="${k}" style="--sa:#${tone(k)[0]};--sb:#${tone(k)[1]};--sx:#${s[3]};--sbtn:#${s[4]};--slab:#${s[5]}"><div class="w split"><div class="trio">${["phase-full", ["telescope", "countdown-jar", "supermoon"][i % 3], ["rocket", "star", "calendar"][i % 3]].map(n => `<img src="UPimg/${k}_${n}.avif" alt="" width="560" height="560"${i > 1 ? ' loading="lazy"' : ""}>`).join("")}</div><div class="stack"><h2>${s[0]}</h2><p class="lead">${s[6]}</p><button class="btn" data-wear="${k}">Wear it</button></div></div></section>`).join("")}</div>
<section><div class="w stack"><h2>Can't choose?</h2><p class="lead">With <a href="pro.html" style="white-space:nowrap">?moon Pro</a> you don't have to. Switch as often as you like, and the app icon and widgets change along.</p></div></section>`, { app: moon });

page("moon/pro.html", "?moon Pro", "What is free in ?moon, what Pro adds, what it costs and how to cancel.", `
<div class="w head"><h1>Tonight is free</h1><p class="lead">So is tomorrow, at any time of the day. Pro is for every other day, past or future, and for people who like to change their moon.</p></div>
<section><div class="w split"><div class="cell"><table><thead><tr><th><span class="note">What you get</span></th><th>Free</th><th>Pro</th></tr></thead><tbody>
${[["The moon today and tomorrow, at any time", "Yes", "Yes"], ["Finding it through the camera", "Yes", "Yes"], ["Eclipses and supermoons, now and ahead", "Yes", "Yes"], ["Sounds, shooting stars and movement", "Yes", "Yes"], ["Your moon records", "Yes", "Yes"], ["The moon on any other day, past or future", "–", "Yes"], ["The stories behind moon names and festivals", "–", "Yes"], ["Skins you can use", "1", "5"], ["App icons that match your skin", "1", "5"], ["Moon, Days Ahead and Jar widgets", "–", "Yes"], ["Ads or tracking", "None", "None"]].map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td><b>${r[2]}</b></td></tr>`).join("")}</tbody></table></div>
<div class="stack"><p class="price">£14.99</p><p class="lead">for a whole year. That's about £1.25 a month.</p><p>This is the price in the United Kingdom. The app always shows the price for your country before you pay.</p><p class="note">Pro is a subscription that renews every year until you cancel. You buy it inside the app, with your Apple Account.</p></div></div></section>
<section><div class="w"><h2 style="margin-bottom:20px">Before you decide</h2><div class="cell">${qa([
  ["How does the renewal work?", "Your Apple Account is charged when you confirm, and again within the last 24 hours of each year at the price that applies then. If you cancel at least 24 hours before the year ends, nothing more is charged. Apple tells you about price changes and asks you to agree first where that is needed."],
  ["How do I cancel?", "Open the Settings app of your device, tap your name, then Subscriptions, then ?moon. You'll also find it in ?moon itself, in the settings. You keep Pro until the end of the year you paid for."],
  ["What happens to my skin when Pro ends?", "You keep the one you're using. Your settings and records stay as they are. Widgets go back to a locked look, and other days are blurred again."],
  ["I also have ?weather Pro or ?sun Pro. Does it count here?", "No, each app has its own Pro. Buying one doesn't unlock the others."],
  ["I have more than one device. Do I pay twice?", "No. Use the same Apple Account and choose Restore on the Pro page of the other device."],
  ["Can I get my money back?", `Apple handles payments, so Apple decides about refunds. Ask at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. The rights you have by law, such as a right to withdraw, stay the same.`]])}</div></div></section>`, { app: moon });

page("moon/guide.html", "A guide to ?moon", "What every view, slider, switch and widget in ?moon does.", `
<div class="w head"><h1>The guide</h1><p class="lead">You can use ?moon without reading a word of this. But if you ever wondered what the dots mean, it's here.</p></div>` + doc([
  ["Getting started", `<p>After the short film you choose a skin. Swipe through the moons, tap one to have a closer look, and confirm the one you like. Then the app asks if it may use your location. Say yes to see the sky where you are. Without it, you see the sky over Greenwich.</p>`],
  ["The sky", `<p>The ring is your horizon, with you in the middle and the four directions around you. The dots are the path of the moon on this day. Bright dots are above the horizon, faint ones are below it, where you can't see the moon.</p><p>At the bottom you see the phase, how much of the moon is lit, and where you are.</p>`],
  ["Changing the time", `<p>Drag the slider on the right to move through the day. The arrows mark moonrise, moonset and the moment the moon is highest. Tap one to go there, and tap <b>Now</b> to come back.</p>`],
  ["Changing the day", `<p>The slider on the left has a little moon for every day. Drag it, or tap a date. <b>Today</b> brings you back. Today and tomorrow are free. On other days the moon is blurred until you have <a href="pro.html">Pro</a>.</p>`],
  ["The calendar", `<p>The button at the bottom right opens a month at a time. Days with a dot have a new moon, a full moon or a quarter. Tap a day to see its sky.</p>`],
  ["The camera", `<p>The button at the bottom left looks through your camera and puts the moon where it really is. Turn around until you've found it. If it's below the horizon, you'll find it below your feet. The picture isn't recorded. In Settings, under Default view, you can let the app open this way.</p>`],
  ["Events", `<p>Tap the phase at the bottom of the sky. <b>Astronomy</b> has supermoons and eclipses. An eye tells you if you can see an eclipse from where you are: green for all of it, orange for a part, red for nothing. <b>Culture</b> has the names of the full moons and the festivals that follow the moon.</p><p>The question mark at the top explains every kind of event. Tap <b>Show it in the sky</b> on an event's page to see where the moon is at that moment.</p>`],
  ["Eclipses, safely", `<p>A lunar eclipse is safe to watch with your bare eyes. A solar eclipse is not: never look at the sun without proper eclipse glasses, not even when most of it is covered, and don't point your camera at it.</p>`],
  ["Skins", `<p>Go to Settings and swipe through the row of skins. Tap one to see it full size. You can use one skin for free and all five with <a href="pro.html">Pro</a>. The app icon follows your skin. iOS shows a short message each time an icon changes, and apps can't switch that off.</p>`],
  ["Widgets", `<p>Widgets are part of Pro. Touch and hold an empty spot on your Home Screen, tap Edit, then Add Widget, and look for ?moon.</p><ul><li><b>The Moon</b> in small, medium and large: the moon right now, and when it rises and sets.</li><li><b>Days Ahead</b> in small and medium: how the moon changes over the next days.</li><li><b>Countdown Jar</b> in small and medium: fills up day by day until the next full moon.</li></ul><p>They show the sky of the place where you last opened the app.</p>`],
  ["Sounds", `<p>In Settings, Sound effects, you can turn everything off at once or go through the list. There are twenty switches, and every skin has notes of its own. The sounds follow the silent mode of your iPhone and play along with music.</p>`],
  ["Other settings", `<ul><li><b>Default view:</b> open the app with the sky or the camera.</li><li><b>Distance:</b> miles or kilometres.</li><li><b>Shooting stars:</b> visitors in the background.</li><li><b>Move with phone:</b> the sky leans when you tilt your device.</li></ul>`],
  ["Your moon records", `<p>Settings also keeps a small diary: on how many days you looked at the moon, how many full moons you caught, the brightest, nearest and highest one, and the places you've been. It only counts the real moon on days you open the app, and it lives on your device alone.</p>`],
  ["Moving less", `<p>If Reduce Motion is on in the settings of your device, the app leaves out most of the flying and floating by itself.</p>`],
]), { app: moon });

page("moon/help.html", "Help with ?moon", "Questions and answers about ?moon: times, location, camera, widgets, Pro and more.", `
<div class="w head"><h1>Questions and answers</h1><p class="lead">Can't find yours? <a href="../support.html">Ask us</a>, or look in <a href="guide.html">the guide</a> to see how everything works.</p></div>
${[["The moon", [
  ["The moon isn't where the app says", "First check that the place at the bottom is right. In the camera, the compass of your device decides which way you're facing: move away from magnets and metal, such as a car or a magnetic case, and wave your phone in a figure eight."],
  ["Why is another app a few minutes off?", "Moonrise and moonset depend on where exactly you are and on how the air bends the light. A minute or two is normal. Hills and houses make a bigger difference than that."],
  ["Why does the moon rise during the day?", "It does that about half of the time. The moon is up for roughly twelve hours, but only a full moon keeps to the night."],
  ["Can I use it for tides, sailing or hiking?", "Not as your only source. ?moon is made for looking up, not for decisions about safety."]]],
 ["Location and camera", [
  ["The app shows Greenwich", "It doesn't know where you are. Open the Settings app of your device, go to Privacy &amp; Security, Location Services, ?moon, and choose While Using the App."],
  ["The camera stays black", "Open the Settings app of your device, go to Privacy &amp; Security, Camera, and turn it on for ?moon."],
  ["Does it record anything?", `No. The camera picture is only used at that moment and never leaves your device. <a href="privacy.html">The privacy policy</a> has all the details.`]]],
 ["Looks and sounds", [
  ["Can I change the skin I chose?", "You can look at all skins at any time. Using a different one than your free one needs Pro."],
  ["Why does iOS tell me that the icon has changed?", "The icon follows your skin, and iOS announces that every time. Apps can't turn this message off."],
  ["I can't hear anything", "Turn off silent mode, turn up the volume while the app is open, and check Settings, Sound effects."],
  ["It moves too much for me", "Turn off Move with phone and Shooting stars in the app's settings. Reduce Motion in the settings of your device calms everything down."]]],
 ["Widgets and Pro", [
  ["The moon is blurred", "You're looking at a day that needs Pro. Tap Today or Now to come back. Today and tomorrow are always free."],
  ["My widget shows a lock", "Widgets are part of Pro. If you have Pro, open the app once so the widget hears about it. On a new device, choose Restore on the Pro page first."],
  ["I paid, but Pro is still locked", "Open Settings, then the Pro page, and choose Restore. Make sure you're signed in to the App Store with the account you paid with."],
  ["How do I cancel or get a refund?", `<a href="pro.html">The page about Pro</a> explains both.`]]],
 ["Your data", [
  ["Do you know where I am?", "No. Your position is only sent to Apple, to find the name of the town. None of it comes to us."],
  ["How do I delete my data?", "Delete the app. Your settings and records only exist on your device, and in its backup if you make one."]]],
].map(([t, l]) => `<section style="padding-block:0 34px"><div class="w"><h2 style="font-size:1.7rem;margin-bottom:14px">${t}</h2><div class="cell">${qa(l)}</div></div></section>`).join("")}`, { app: moon });

// MARK: ?sun

const sunViews = [
  ["The sundial", "sundial", "sundial", "A shadow you can trust", "A small sundial stands in the middle of the screen. The light comes from where the sun really is, so the shadow falls the way a real one would. Turn around and it turns with you.", [["Daylight", "30° high"], ["Rises", "04:43"], ["Highest", "13:00"], ["Sets", "21:17"]]],
  ["Camera", "sunglasses", "sunglasses", "Where is it, exactly?", "The camera view puts a 3D sun where the real one is, behind clouds, houses or the ground if it has to be. Turn until you've found it and your iPhone gives you a small tap.", [["Works", "Day and night"], ["Pictures", "Never recorded"]]],
  ["Calendar", "calendar", "calendar", "Pick a day", "A month at a time, with a dot on the days a season starts and when the sun is nearest or farthest. Tap a day to see its sun.", [["Spring equinox", "20 March 2027"], ["Summer solstice", "21 June 2027"]]],
  ["Events", "solar-eclipse", "solar-eclipse", "Eclipses, seasons and old festivals", "What is coming up, when it starts, peaks and ends, and whether you'll see any of it from where you are.", [["Annular eclipse", "6 February 2027"], ["Total eclipse", "2 August 2027"]]],
  ["Records", "golden-hour", "golden-hour", "Your own sun diary", "How many days and golden hours you caught, the longest day and the highest sun. Kept on your device alone.", [["Counts", "The real sun only"], ["Kept", "On your device"]]],
];

page("sun/index.html", "?sun", "A sun app for iPhone and iPad: a 3D sundial with real light, sunrise and sunset, solar eclipses, widgets and five skins. No tracking.", `
<section class="hero"><div class="w split">
  <div class="stack"><h1>A tiny sundial for the real sun.</h1><p class="lead">?sun stands a small 3D sundial on your screen and lights it from where the sun really is. Made of lava, gold mirrors, brass gears or a fried egg: that part is up to you.</p>
  <div class="row" style="padding-top:10px">${get(sun)}<button class="btn soft pick-text" data-next>Another skin</button></div><p class="note">For iPhone and iPad with iOS or iPadOS 18 or later. Free with one skin.</p></div>
  <div class="around">${phone({ alt: "?sun on an iPhone, with a 3D sundial and its long shadow" })}${fl("sun", "36%", "right:-3%;top:8%", 34)}${fl("sunflower", "24%", "left:0;top:18%", 24)}${fl("cloud", "20%", "left:2%;top:58%", 44)}${fl("sunglasses", "30%", "right:-1%;top:66%", 38)}</div>
</div></section>

<section id="views"><div class="w"><div class="stack"><h2>Five ways to follow the sun</h2><p class="lead">None of them needs you to look straight at it. Have a look around:</p></div>
  <div class="tabs" role="tablist" aria-label="Views" style="margin-top:24px">${sunViews.map((t, i) => `<button role="tab" id="t${i}" aria-controls="v${i}">${m(t[2], 104)}${t[0]}</button>`).join("")}</div>
  ${sunViews.map((t, i) => `<div class="view" role="tabpanel" id="v${i}" aria-labelledby="t${i}"><div class="pic">${m(t[1], 560, i ? 'loading="lazy"' : "")}</div><div class="stack"><h3 style="font-size:clamp(1.6rem,3vw,2.2rem)">${t[3]}</h3><p>${t[4]}</p><ul class="vals">${t[5].map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join("")}</ul></div></div>`).join("")}
  <p class="note" style="margin-top:20px">Times for London on 12 June 2027.</p><p style="margin-top:14px"><a href="guide.html">Read how everything works</a></p></div></section>

<section><div class="w split"><div class="around">${phone({ src: "screen_sun_eclipse", lazy: true, alt: "The page of the total solar eclipse on 2 August 2027, with how much of the sun is covered and the times" })}</div>
  <div class="stack"><h2>Will I see that eclipse?</h2><p class="lead">On 2 August 2027 the moon covers the whole sun over southern Spain and North Africa. In London it covers less than half.</p><p>?sun works it out for the place where you are: all of it, a part of it, or nothing this time. Each eclipse has a page of its own with the times and how to watch it safely. One tap shows it in the sky.</p><p>Never look at the sun without proper eclipse glasses.</p></div></div></section>

<section><div class="w split flip"><div class="widgets"><div><img src="UPimg/sun_widget_large.avif" alt="Large widget with the sun right now, sunrise, sunset and the days ahead" width="686" height="720" loading="lazy"><img src="UPimg/sun_widget_days.avif" alt="Medium widget with how long the sun is up over the next days" width="720" height="336" loading="lazy"></div><div><img src="UPimg/sun_widget_jar.avif" alt="Small widget with a jar that fills up until the next season" width="400" height="400" loading="lazy"><img src="UPimg/sun_widget_small.avif" alt="Small widget with the sun right now" width="400" height="400" loading="lazy"><img src="UPimg/sun_widget_week.avif" alt="Small widget with the next days" width="400" height="400" loading="lazy"></div></div>
  <div class="stack"><h2>A jar full of daylight</h2><p class="lead">The Countdown Jar fills up a little every day until the next season begins. There are two more widgets: The Sun, and Days Ahead.</p><p>They work everything out on your device, so they never have to wait for a connection. Widgets wear the skin you picked and are part of <a href="pro.html" style="white-space:nowrap">?sun Pro</a>.</p></div></div></section>

<section><div class="w split"><div class="stack"><h2>People have always looked up</h2><p class="lead">The first sunrise of the year in Japan, Nowruz, Stonehenge at midsummer, Inti Raymi in the Andes.</p><p>Under Culture you'll find the festivals that follow the sun, all around the world. Everyone can see the list. The stories behind them come with Pro.</p></div>
  <div class="cell stack"><h3>All optional</h3><p>Twenty kinds of sound with a switch each, clouds and stars, your location, the camera, miles or kilometres, and what your sun is made of.</p><h3>Never optional</h3><p>Your privacy. There is no account, no advertising and no tracking, and we never receive your location or what your camera sees. <a href="privacy.html">The privacy policy</a> is written to be read.</p></div></div></section>

<section><div class="w stack"><h2>It needs no signal</h2><p class="lead">The sun is very punctual, so ?sun can work out where it is by itself. On a mountain, at sea or in airplane mode.</p><p style="max-width:44em">Only the name of your town comes from Apple Maps, and that needs a connection. The times are close, but not exact to the second, and hills or houses can hide the sun a little longer.</p><div class="row" style="padding-top:12px"><a class="btn" href="skins.html">Look at the skins</a><a class="btn soft" href="help.html">Questions and answers</a></div></div></section>`, { app: sun });

page("sun/skins.html", "Skins for ?sun", "All five skins of ?sun, each with its own 3D sun, sundial, colours, sounds and app icon.", `
<div class="w head"><h1>Five suns</h1><p class="lead">A skin isn't a wallpaper. Each one has its own sun and sundial, its own pieces around them, a colour scheme, sounds, widgets and an app icon to match. Pick one for free when you start, and look around in all the others. Tap “Wear it” to dress these pages too.</p></div>
<div style="padding-bottom:0">${Object.entries(sunSkins).map(([k, s], i) => `<section class="band" id="${k}" style="--sa:#${tone(k)[0]};--sb:#${tone(k)[1]};--sx:#${s[3]};--sbtn:#${s[4]};--slab:#${s[5]}"><div class="w split"><div class="trio">${["sun", "sundial", ["sunglasses", "sunflower", "daylight-jar"][i % 3]].map(n => `<img src="UPimg/${k}_${n}.avif" alt="" width="560" height="560"${i > 1 ? ' loading="lazy"' : ""}>`).join("")}</div><div class="stack"><h2>${s[0]}</h2><p class="lead">${s[6]}</p><button class="btn" data-wear="${k}">Wear it</button></div></div></section>`).join("")}</div>
<section><div class="w stack"><h2>Can't choose?</h2><p class="lead">With <a href="pro.html" style="white-space:nowrap">?sun Pro</a> you don't have to. Switch as often as you like, and the app icon and widgets change along.</p></div></section>`, { app: sun });

page("sun/pro.html", "?sun Pro", "What is free in ?sun, what Pro adds, what it costs and how to cancel.", `
<div class="w head"><h1>Today is free</h1><p class="lead">So is tomorrow, at any time of the day. Pro is for every other day, past or future, and for people who like to change their sun.</p></div>
<section><div class="w split"><div class="cell"><table><thead><tr><th><span class="note">What you get</span></th><th>Free</th><th>Pro</th></tr></thead><tbody>
${[["The sundial today and tomorrow, at any time", "Yes", "Yes"], ["Finding the sun through the camera", "Yes", "Yes"], ["Eclipses and seasons, now and ahead", "Yes", "Yes"], ["Sounds, clouds and stars", "Yes", "Yes"], ["Your sun records", "Yes", "Yes"], ["The sun on any other day, past or future", "–", "Yes"], ["The stories behind the sun festivals", "–", "Yes"], ["Skins you can use", "1", "5"], ["App icons that match your skin", "1", "5"], ["Sun, Days Ahead and Jar widgets", "–", "Yes"], ["Ads or tracking", "None", "None"]].map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td><b>${r[2]}</b></td></tr>`).join("")}</tbody></table></div>
<div class="stack"><p class="price">£14.99</p><p class="lead">for a whole year. That's about £1.25 a month.</p><p>This is the price in the United Kingdom. The app always shows the price for your country before you pay.</p><p class="note">Pro is a subscription that renews every year until you cancel. You buy it inside the app, with your Apple Account.</p></div></div></section>
<section><div class="w"><h2 style="margin-bottom:20px">Before you decide</h2><div class="cell">${qa([
  ["How does the renewal work?", "Your Apple Account is charged when you confirm, and again within the last 24 hours of each year at the price that applies then. If you cancel at least 24 hours before the year ends, nothing more is charged. Apple tells you about price changes and asks you to agree first where that is needed."],
  ["How do I cancel?", "Open the Settings app of your device, tap your name, then Subscriptions, then ?sun. You'll also find it in ?sun itself, in the settings. You keep Pro until the end of the year you paid for."],
  ["What happens to my skin when Pro ends?", "You keep the one you're using. Your settings and records stay as they are. Widgets go back to a locked look, and other days are blurred again."],
  ["I also have ?weather Pro or ?moon Pro. Does it count here?", "No, each app has its own Pro. Buying one doesn't unlock the others."],
  ["I have more than one device. Do I pay twice?", "No. Use the same Apple Account and choose Restore on the Pro page of the other device."],
  ["Can I get my money back?", `Apple handles payments, so Apple decides about refunds. Ask at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. The rights you have by law, such as a right to withdraw, stay the same.`]])}</div></div></section>`, { app: sun });

page("sun/guide.html", "A guide to ?sun", "What every view, slider, switch and widget in ?sun does.", `
<div class="w head"><h1>The guide</h1><p class="lead">You can use ?sun without reading a word of this. But if you ever wondered what the shadow is telling you, it's here.</p></div>` + doc([
  ["Getting started", `<p>After the short film you choose a skin. Swipe through the suns, tap one to have a closer look, and confirm the one you like. Then the app asks if it may use your location. Say yes to see the sun where you are. Without it, you see the sun over Greenwich.</p>`],
  ["The sundial", `<p>The sundial stays in the middle of the screen. The light comes from the direction of the real sun, worked out from your place, the time and the compass of your device. Low sun means a long shadow, high sun a short one. Turn around and the shadow turns too.</p><p>You can turn the sundial with your finger to see it from another side. Let go and it goes back to its place. At night there is no sun to cast a shadow.</p><p>At the bottom you see what the sun is doing, how high it stands, and where you are.</p>`],
  ["Changing the time", `<p>Drag the slider on the right to move through the day. The arrows mark sunrise, sunset and the moment the sun is highest. Tap one to go there, and tap <b>Now</b> to come back.</p>`],
  ["Changing the day", `<p>Use the slider on the left, or tap a date. <b>Today</b> brings you back. Today and tomorrow are free. On other days the picture is blurred until you have <a href="pro.html">Pro</a>.</p>`],
  ["The calendar", `<p>The button at the bottom right opens a month at a time. A dot marks the first day of a season, and when the sun is nearest or farthest. Tap a day to go there.</p>`],
  ["The camera", `<p>The button at the bottom left looks through your camera and puts a 3D sun where the real one is. Turn around until you've found it. After sunset, you'll find it below your feet. The picture isn't recorded. In Settings, under Default view, you can let the app open this way.</p><p>Look at the screen, not at the sky: never look straight at the sun, and don't keep the camera pointed at it for long.</p>`],
  ["Events", `<p>Tap the words at the bottom of the screen. <b>Astronomy</b> has the seasons, solar eclipses, and the earliest and latest sunrise and sunset. An eye tells you if you can see an eclipse from where you are: all of it, a part, or nothing. <b>Culture</b> has the festivals that follow the sun.</p><p>The question mark at the top explains every kind of event. Tap <b>Show it in the sky</b> on an event's page to see where the sun is at that moment.</p>`],
  ["Eclipses, safely", `<p>Never look at the sun without proper eclipse glasses, not even when most of it is covered. Sunglasses are not enough. Don't point your camera or binoculars at it without a solar filter.</p>`],
  ["Skins", `<p>Go to Settings and swipe through the row of skins. Tap one to see it full size. You can use one skin for free and all five with <a href="pro.html">Pro</a>. The app icon follows your skin. iOS shows a short message each time an icon changes, and apps can't switch that off.</p>`],
  ["Widgets", `<p>Widgets are part of Pro. Touch and hold an empty spot on your Home Screen, tap Edit, then Add Widget, and look for ?sun.</p><ul><li><b>The Sun</b> in small, medium and large: the sun right now, how high it stands, and when it rises and sets.</li><li><b>Days Ahead</b> in small and medium: how long the sun is up over the next days.</li><li><b>Countdown Jar</b> in small and medium: fills up day by day until the next season begins.</li></ul><p>They show the sun of the place where you last opened the app.</p>`],
  ["Sounds", `<p>In Settings, Sound effects, you can turn everything off at once or go through the list. There are twenty switches, and every skin has notes of its own. The sounds follow the silent mode of your iPhone and play along with music.</p>`],
  ["Other settings", `<ul><li><b>Default view:</b> open the app with the sundial or the camera.</li><li><b>Distance:</b> miles or kilometres.</li><li><b>Clouds and stars:</b> visitors in the background.</li></ul>`],
  ["Your sun records", `<p>Settings also keeps a small diary: days with the sun, golden hours, the highest sun, the longest day, the nearest it has been, and the places you've been. It only counts the real sun on days you open the app, and it lives on your device alone.</p>`],
  ["Moving less", `<p>If Reduce Motion is on in the settings of your device, the app leaves out most of the flying and floating by itself.</p>`],
]), { app: sun });

page("sun/help.html", "Help with ?sun", "Questions and answers about ?sun: shadow, times, location, camera, widgets, Pro and more.", `
<div class="w head"><h1>Questions and answers</h1><p class="lead">Can't find yours? <a href="../support.html">Ask us</a>, or look in <a href="guide.html">the guide</a> to see how everything works.</p></div>
${[["The sun", [
  ["The shadow points the wrong way", "The light follows the compass of your device. Move away from magnets and metal, such as a car or a magnetic case, and wave your phone in a figure eight. Also check that the place at the bottom is right."],
  ["Why is there no shadow?", "The sun is probably below the horizon. Tap the arrow for sunrise to see the shadow come back."],
  ["Why is another app a few minutes off?", "Sunrise and sunset depend on where exactly you are and on how the air bends the light. A minute or two is normal. Hills and houses make a bigger difference than that."],
  ["Why isn't the sun highest at 12 o'clock?", "Clocks follow time zones and summer time. The sun doesn't."],
  ["Does it tell me when I need sunscreen?", "No. ?sun shows where the sun is, not how strong it is. Please don't use it for decisions about your health or safety."]]],
 ["Location and camera", [
  ["The app shows Greenwich", "It doesn't know where you are. Open the Settings app of your device, go to Privacy &amp; Security, Location Services, ?sun, and choose While Using the App."],
  ["The camera stays black", "Open the Settings app of your device, go to Privacy &amp; Security, Camera, and turn it on for ?sun."],
  ["Does it record anything?", `No. The camera picture is only used at that moment and never leaves your device. <a href="privacy.html">The privacy policy</a> has all the details.`]]],
 ["Looks and sounds", [
  ["Can I change the skin I chose?", "You can look at all skins at any time. Using a different one than your free one needs Pro."],
  ["Why does iOS tell me that the icon has changed?", "The icon follows your skin, and iOS announces that every time. Apps can't turn this message off."],
  ["I can't hear anything", "Turn off silent mode, turn up the volume while the app is open, and check Settings, Sound effects."],
  ["It moves too much for me", "Turn off Clouds and stars in the app's settings. Reduce Motion in the settings of your device calms everything down."]]],
 ["Widgets and Pro", [
  ["The picture is blurred", "You're looking at a day that needs Pro. Tap Today or Now to come back. Today and tomorrow are always free."],
  ["My widget shows a lock", "Widgets are part of Pro. If you have Pro, open the app once so the widget hears about it. On a new device, choose Restore on the Pro page first."],
  ["I paid, but Pro is still locked", "Open Settings, then the Pro page, and choose Restore. Make sure you're signed in to the App Store with the account you paid with."],
  ["How do I cancel or get a refund?", `<a href="pro.html">The page about Pro</a> explains both.`]]],
 ["Your data", [
  ["Do you know where I am?", "No. Your position is only sent to Apple, to find the name of the town. None of it comes to us."],
  ["How do I delete my data?", "Delete the app. Your settings and records only exist on your device, and in its backup if you make one."]]],
].map(([t, l]) => `<section style="padding-block:0 34px"><div class="w"><h2 style="font-size:1.7rem;margin-bottom:14px">${t}</h2><div class="cell">${qa(l)}</div></div></section>`).join("")}`, { app: sun });

page("support.html", "Support", "Get help with the ? apps.", `
<div class="w head"><h1>How can we help?</h1><p class="lead">Most questions already have an answer. For everything else, there's us.</p></div>
<section><div class="w split" style="align-items:stretch"><div class="cell stack"><div style="width:120px">${m("partly-cloudy-day", 560)}</div><h2>?weather</h2><p>Forecasts, location, widgets, sounds and Pro.</p><p><a href="weather/help.html">Questions and answers</a><br><a href="weather/guide.html">The guide</a><br><a href="weather/pro.html">Pro, cancelling and refunds</a></p></div>
<div class="cell stack"><div style="width:120px">${mm("phase-full", 560)}</div><h2>?moon</h2><p>The sky, the camera, events, widgets and Pro.</p><p><a href="moon/help.html">Questions and answers</a><br><a href="moon/guide.html">The guide</a><br><a href="moon/pro.html">Pro, cancelling and refunds</a></p></div>
<div class="cell stack"><div style="width:120px">${mm("sun", 560, "magma")}</div><h2>?sun</h2><p>The sundial, the camera, events, widgets and Pro.</p><p><a href="sun/help.html">Questions and answers</a><br><a href="sun/guide.html">The guide</a><br><a href="sun/pro.html">Pro, cancelling and refunds</a></p></div></div></section>
<section><div class="w"><div class="cell stack"><h2>Write to us</h2><p>To reach us, ${contact}.</p><p>It helps to know which device you have, which version of iOS it runs, and which version of the app you're using. You'll find the last one at the bottom of the app's settings.</p><h3>About a payment</h3><p>We can't see or change payments. Apple can, at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</p></div></div></section>`);

page("privacy.html", "Privacy on this website", "This website sets no cookies and tracks nobody.", `
<div class="w head"><h1>Privacy, all of it</h1><p class="lead">Each app has its own privacy policy, because each app does different things. This page is about the website.</p></div>` + doc([
  ["Privacy policies of the apps", apps.map(a => `<p><a href="${a.folder}/privacy.html">Privacy Policy for ${a.name}</a><br><a href="${a.folder}/terms.html">Terms of Service for ${a.name}</a></p>`).join("")],
  ["What this website does", `<p>It shows you pages. There are no cookies, no analytics, no ads and no accounts. Fonts, pictures and scripts all come from the site itself, so your visit isn't passed on to anyone for them.</p>`],
  ["What it remembers", `<p>If you choose a skin or use the switches on the first page, your browser keeps that choice so the site looks the same next time. It stays in your browser and isn't sent anywhere. Clear the data of this site in your browser to forget it.</p>`],
  ["Where it is hosted", `<p>The site is hosted by GitHub Pages, a service of GitHub, Inc. in the United States. When you visit, GitHub receives your IP address and may log it for security. We don't get to see these logs. You can read more in <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a>.</p>`],
  ["Links", `<p>Some links go to Apple or GitHub. Once you're there, their rules apply.</p>`],
  ["Who is responsible", `<p>This website is run by ${who}. For questions, go to <a href="support.html">the support page</a>.</p>`],
  ["Changes", `<p>If the site starts doing something different, this page changes first. ${date}.</p>`],
]));

page("404.html", "Not here", "This page doesn't exist.", `<section class="hero"><div class="w stack"><h1>This page was optional.</h1><p class="lead">It seems we left it out. Or the address has a typo in it.</p><div class="row"><a class="btn" href="./">Back to the start</a></div></div></section>`, { base: true });

// MARK: Writing

for (const p of pages) {
  const deep = p.path.includes("/"), up = p.base ? new URL(config.address).pathname : deep ? "../" : "", set = p.app?.folder ?? "weather", skin = usual[set];
  const links = p.app
    ? [["index.html", "App"], ["skins.html", "Skins"], ["guide.html", "Guide"], ["pro.html", "Pro"], ["help.html", "Help"]]
    : [["weather/", "?weather"], ["moon/", "?moon"], ["sun/", "?sun"], ["about.html", "About"], ["support.html", "Support"]];
  const file = p.path.split("/").pop();
  const tail = p.path.replace(/index\.html$/, "");
  const s = sets[set][skin].with(1, tone(skin)[0]).with(2, tone(skin)[1]);
  const html = `<!doctype html>
<html lang="en" style="--a:#${s[1]};--b:#${s[2]};--x:#${s[3]};--btn:#${s[4]};--lab:#${s[5]}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${p.base ? `<base href="${up}">` : ""}<title>${p.path === "index.html" ? p.title : `${p.title} · The ? apps`}</title><meta name="description" content="${p.about}">
<meta name="theme-color" content="#${s[1]}">${p.base ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${config.address}${tail}">`}
<meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.about}"><meta property="og:type" content="website"><meta property="og:url" content="${config.address}${tail}"><meta property="og:image" content="${config.address}img/share${p.app ? "-" + p.app.folder : ""}.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}img/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${up}img/icon.png"><link rel="stylesheet" href="${up}style.css"></head>
<body data-up="${up}" data-set="${set}" data-skin="${skin}"><a class="skip" href="#main">Skip to the content</a>
<header><div class="w bar"><a class="brand" href="${p.app ? "./" : up || "./"}" aria-label="${p.app ? p.app.name : "The ? apps, start page"}">${mark()}${p.app ? p.app.name.slice(1) : "apps"}</a><nav aria-label="Main">${links.map(([h, t]) => `<a href="${p.app ? (h === "index.html" ? "./" : h) : up + h}"${file === h ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav><button class="pick" aria-label="Pick a skin" title="Pick a skin">${m(face[set], 80)}</button></div></header>
<main id="main">${p.body}</main>
<footer><div class="w"><div class="cols"><div><h3>The ? apps</h3><ul><li><a href="${up || "./"}">Start</a></li><li><a href="${up}about.html">About the ?</a></li><li><a href="${up}support.html">Support</a></li><li><a href="${up}privacy.html">Privacy on this site</a></li></ul></div>${apps.map(a => `<div><h3>${a.name}</h3><ul>${[["", "The app"], ["skins.html", "Skins"], ["guide.html", "Guide"], ["pro.html", "Pro"], ["help.html", "Help"], ["privacy.html", "Privacy Policy"], ["terms.html", "Terms of Service"]].map(([h, t]) => `<li><a href="${up}${a.folder}/${h}">${t}</a></li>`).join("")}</ul></div>`).join("")}</div><p class="note">© 2026${config.developer ? " " + config.developer : ""}. Apple, iPhone, iPad, App Store and Apple Weather are trademarks of Apple Inc.</p></div></footer>
${sheet(set)}<script src="${up}site.js"></script></body></html>`.replaceAll("UPimg/", up + "img/").replaceAll("SKIN_", skin + "_").replaceAll("screen_SKIN", "screen_" + skin);
  mkdirSync(dirname(join(out, p.path)), { recursive: true });
  writeFileSync(join(out, p.path), html);
}
const js = readFileSync(join(here, "site.js"), "utf8").replace("SKINS", JSON.stringify(Object.fromEntries(Object.entries(sets).map(([name, set]) => [name, Object.fromEntries(Object.entries(set).map(([k, s]) => [k, s.slice(0, 6).with(1, tone(k)[0]).with(2, tone(k)[1])]))]))));
writeFileSync(join(out, "site.js"), js);
writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p => !p.base).map(p => `<url><loc>${config.address}${p.path.replace(/index\.html$/, "")}</loc></url>`).join("")}</urlset>`);
console.log(pages.length, "pages");

// Every link and picture has to exist.
let bad = 0;
for (const p of pages) {
  const html = readFileSync(join(out, p.path), "utf8");
  for (const [, u] of html.matchAll(/(?:href|src)="([^"#]*)(?:#[^"]*)?"/g)) {
    if (!u || /^(https?:|mailto:)/.test(u) || p.base) continue;
    const f = join(out, dirname(p.path), u); if (!existsSync(u.endsWith("/") ? join(f, "index.html") : f)) { bad++; console.log("missing in", p.path, u) }
  }
}
console.log(bad ? bad + " broken" : "all links fine");
