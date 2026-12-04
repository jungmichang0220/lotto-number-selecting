// 최근 3년(156회) 로또 당첨번호 수집 → data.json
import { writeFileSync } from "node:fs";
const base = Date.UTC(2002, 11, 7); // 1회차 추첨일
const latest = Math.floor((Date.now() + 9 * 3600e3 - base) / (7 * 864e5)) + 1;
const draws = [];
for (let n = latest; n > latest - 156 && n > 0; n--) {
  try {
    const r = await fetch(`https://www.dhlottery.co.kr/common.do?method=getLottoNumber&drwNo=${n}`, {
      headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" },
    });
    const j = await r.json();
    if (j.returnValue !== "success") continue;
    draws.push({ n, date: j.drwNoDate,
      nums: [1,2,3,4,5,6].map(i => j["drwtNo" + i]), bonus: j.bnusNo });
  } catch (e) { console.error(n, e.message); }
}
if (draws.length < 50) { console.error("데이터 부족"); process.exit(1); }
writeFileSync("data.json", JSON.stringify({ updated: new Date().toISOString(), draws }));
console.log("saved", draws.length);
