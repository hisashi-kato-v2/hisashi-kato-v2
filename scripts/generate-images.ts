/**
 * OGP画像とPNGアイコンを生成して public/ に書き出す（`pnpm og`）。
 * 日本語フォント（ヒラギノ）を使うため macOS で実行し、生成物をコミットする。
 */
import { readFile } from "node:fs/promises";
import sharp from "sharp";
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

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="none">
  <rect width="1200" height="630" fill="#fff"/>
  <g font-family="Hiragino Sans" fill="${NAVY}" font-weight="700">
    <text x="72" y="104" font-size="30">${profile.name}<tspan dx="20" font-size="24" font-weight="400" fill="#566171">${profile.jobTitleEn}</tspan></text>
    <text x="70" y="218" font-size="64">${a}${b}</text>
    <text x="70" y="312" font-size="64">${c}${d}</text>
  </g>
  ${towers}
  <path d="M0 575H1200" stroke="${DECK}" stroke-width="7"/>
</svg>`;

await sharp(Buffer.from(og)).png({ palette: true }).toFile("public/og.png");

const icon = await readFile("public/favicon.svg");
await sharp(icon, { density: 600 }).resize(48).png().toFile("public/favicon-48.png");
await sharp(icon, { density: 600 }).resize(180).flatten({ background: NAVY }).png().toFile("public/apple-touch-icon.png");
