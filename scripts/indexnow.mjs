// Meldt alle URL's uit de live sitemap aan bij IndexNow (Bing, Yandex e.a.).
// Gebruik: node scripts/indexnow.mjs   (na een deploy)
const HOST = "akwebsolutions.nl";
const KEY = "30ce126c8d4ba26aedabddd1c6876caf";
const xml = await (await fetch(`https://${HOST}/sitemap.xml?v=${Date.now()}`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URL's gemeld, status ${res.status}`);
