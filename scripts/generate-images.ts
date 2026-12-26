/**
 * OGP画像とPNGアイコンを生成して public/ に書き出す（`pnpm og`）。
 * 日本語フォント（ヒラギノ）を使うため macOS で実行し、生成物をコミットする。
 */
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { en } from "../src/data/en.ts";
import { profile } from "../src/data/profile.ts";

const NAVY = "#12284b";
const DECK = "#cb3d22";
const [a, b, c, d] = profile.headline;

const towers = [150, 450, 750, 1050]
  .map((x) => {
    const cables = Array.from({ length: 9 }, (_, i) => {
      const top = 505 - i * 14;
      const reach = 15.5 * (i + 1);
      return `M${x} ${top}L${x - reach} 575M${x} ${top}L${x + reach} 575`;
    }).join("");
    return `<path d="${cables}" stroke="${NAVY}" stroke-opacity=".45" stroke-width="1.5"/>
      <path d="M${x} 375V575" stroke="${NAVY}" stroke-width="6"/><path d="M${x} 575V630" stroke="${NAVY}" stroke-width="11"/>`;
  })
  .join("");

/** キャッチコピーは2行で描く */
const drawOg = (name: string, jobTitle: string, headline: [string, string], size: number, file: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="none">
  <rect width="1200" height="630" fill="#fff"/>
  <g font-family="Hiragino Sans" fill="${NAVY}" font-weight="700">
    <text x="72" y="104" font-size="30">${name}<tspan dx="20" font-size="24" font-weight="400" fill="#566171">${jobTitle}</tspan></text>
    <text x="70" y="218" font-size="${size}">${headline[0]}</text>
    <text x="70" y="312" font-size="${size}">${headline[1]}</text>
  </g>
  ${towers}
  <path d="M0 575H1200" stroke="${DECK}" stroke-width="7"/>
</svg>`;

  return sharp(Buffer.from(svg)).png({ palette: true }).toFile(`public/${file}`);
};

const [enHeadline] = en.profile.headline;
const enBreak = enHeadline.indexOf(" to move");
await drawOg(profile.name, profile.jobTitleEn, [a + b, c + d], 64, "og.png");
await drawOg(en.profile.name, en.profile.jobTitleEn, [enHeadline.slice(0, enBreak), enHeadline.slice(enBreak + 1)], 56, "og-en.png");

const icon = await readFile("public/favicon.svg");
await sharp(icon, { density: 600 }).resize(48).png().toFile("public/favicon-48.png");
await sharp(icon, { density: 600 }).resize(180).flatten({ background: NAVY }).png().toFile("public/apple-touch-icon.png");
