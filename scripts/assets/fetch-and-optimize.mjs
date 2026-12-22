import fs from "fs";
import path from "path";
import crypto from "crypto";
import sharp from "sharp";

const ROOT = process.cwd();
const ORIGINALS_DIR = path.join(ROOT, "public", "assets", "originals");
const OPTIMIZED_DIR = path.join(ROOT, "public", "assets", "optimized");
const MANIFEST_PATH = path.join(ROOT, "research", "manifests", "assets.json");

const ASSETS = [
  {
    id: "hero-studio-set",
    url: "https://images.unsplash.com/photo-1612544409025-e1f6a56c1152?w=1800&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/film-crew-on-soundstage-workspace-br2HgQuvq6I",
    category: "cinematography",
    aspect: "landscape",
    targetW: 1600,
    targetH: 900,
    alt: "Film crew working around camera and lighting equipment on a dark soundstage",
    focalPoint: "50% 45%",
    routes: ["/", "/home/02", "/home/03", "/layouts"],
  },
  {
    id: "hero-editorial-frame",
    url: "https://images.unsplash.com/photo-1577190651915-bf62d54d5b36?w=1800&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/s/photos/film-lighting",
    category: "cinematography",
    aspect: "landscape",
    targetW: 1600,
    targetH: 900,
    alt: "Studio lighting rig illuminating a cinematic production set",
    focalPoint: "50% 50%",
    routes: ["/home/02", "/about", "/services"],
  },
  {
    id: "project-meridian",
    url: "https://images.unsplash.com/photo-1763351759077-b5a50c283a1f?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/@neganova",
    category: "portfolio",
    aspect: "landscape",
    targetW: 1600,
    targetH: 1000,
    alt: "Atmospheric landscape captured in muted twilight tones for Meridian documentary",
    focalPoint: "50% 50%",
    routes: ["/", "/work", "/work/meridian-drift"],
  },
  {
    id: "project-velvet-hour",
    url: "https://images.unsplash.com/photo-1643753072729-d54252008db0?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/a-close-up-of-a-car-SQNgUerbjXs",
    category: "portfolio",
    aspect: "landscape",
    targetW: 1600,
    targetH: 1000,
    alt: "Moody automotive bodywork lit with controlled studio reflections",
    focalPoint: "50% 55%",
    routes: ["/", "/work", "/work/night-transit"],
  },
  {
    id: "project-analog-signal",
    url: "https://images.unsplash.com/photo-1576514129883-2f1d47a65da6?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/empty-stage-with-lights-8XxF2kYHIgo",
    category: "portfolio",
    aspect: "landscape",
    targetW: 1600,
    targetH: 1000,
    alt: "Empty performance stage with vertical light bars and projection screen",
    focalPoint: "50% 50%",
    routes: ["/", "/work", "/work/analog-signal"],
  },
  {
    id: "project-glass-harbor",
    url: "https://images.unsplash.com/photo-1701624978192-52eb4924c840?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/people-walking-on-street-during-night-time-n5DsOs-lPTU",
    category: "portfolio",
    aspect: "landscape",
    targetW: 1600,
    targetH: 1000,
    alt: "Pedestrians moving across a moody urban street at night",
    focalPoint: "50% 55%",
    routes: ["/", "/work", "/work/glass-harbor"],
  },
  {
    id: "project-static-choir",
    url: "https://images.unsplash.com/photo-1678174809803-6ec677a398e0?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/stage-lights-illuminating-a-dark-venue-with-blue-hues-ONYijuqr8aw",
    category: "portfolio",
    aspect: "landscape",
    targetW: 1600,
    targetH: 1000,
    alt: "Wide concert lighting beams cutting across a dark auditorium",
    focalPoint: "50% 45%",
    routes: ["/", "/work", "/work/static-choir"],
  },
  {
    id: "project-iron-kiln",
    url: "https://images.unsplash.com/photo-1558620013-a08999547a36?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/s/photos/stage",
    category: "portfolio",
    aspect: "landscape",
    targetW: 1600,
    targetH: 1000,
    alt: "Monochrome stage geometry with dramatic overhead spotlights",
    focalPoint: "50% 50%",
    routes: ["/", "/work", "/work/monochrome-session"],
  },
  {
    id: "service-cinematography",
    url: "https://images.unsplash.com/photo-1757845701047-69080f6b1139?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/professional-camera-rig-with-monitor-and-lenses-feySQdnLQv0",
    category: "services",
    aspect: "landscape",
    targetW: 1400,
    targetH: 900,
    alt: "Cinema camera rig mounted with field monitor and prime lenses",
    focalPoint: "50% 50%",
    routes: ["/services", "/services/commercial-production"],
  },
  {
    id: "service-color-grading",
    url: "https://images.unsplash.com/photo-1666728451779-85c0bc53d2ef?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/a-screenshot-of-a-computer-Y6oKbxRX0ig",
    category: "services",
    aspect: "landscape",
    targetW: 1400,
    targetH: 900,
    alt: "Post-production grading monitor and dark finishing interface",
    focalPoint: "50% 50%",
    routes: ["/services", "/services/color-grading"],
  },
  {
    id: "service-sound-design",
    url: "https://images.unsplash.com/photo-1499007049990-6133dbc5b52a?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/modern-audio-mixing-console-with-illuminated-controls-and-faders-uo5cF3A_OP8",
    category: "services",
    aspect: "landscape",
    targetW: 1400,
    targetH: 900,
    alt: "Illuminated audio mixing console faders inside a sound design room",
    focalPoint: "50% 55%",
    routes: ["/services", "/services/sound-design"],
  },
  {
    id: "service-post-production",
    url: "https://images.unsplash.com/photo-1490810194309-344b3661ba39?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/s/photos/video-editing",
    category: "services",
    aspect: "landscape",
    targetW: 1400,
    targetH: 900,
    alt: "Dark editorial suite configured for offline and online film editing",
    focalPoint: "50% 50%",
    routes: ["/services", "/services/post-production"],
  },
  {
    id: "team-elena-vance",
    url: "https://images.unsplash.com/photo-1557053910-d9eadeed1c58?w=1000&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/s/photos/studio-portrait",
    category: "team",
    aspect: "portrait",
    targetW: 800,
    targetH: 1000,
    alt: "Studio portrait of Elena Vance, Executive Producer",
    focalPoint: "50% 22%",
    routes: ["/about", "/team", "/team/elena-vance"],
  },
  {
    id: "team-marcus-chen",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1000&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/man-portrait",
    category: "team",
    aspect: "portrait",
    targetW: 800,
    targetH: 1000,
    alt: "Studio portrait of Marcus Chen, Director of Photography",
    focalPoint: "50% 22%",
    routes: ["/about", "/team", "/team/marcus-chen"],
  },
  {
    id: "team-priya-nair",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/woman-portrait",
    category: "team",
    aspect: "portrait",
    targetW: 800,
    targetH: 1000,
    alt: "Studio portrait of Priya Nair, Lead Colorist",
    focalPoint: "50% 20%",
    routes: ["/about", "/team", "/team/priya-nair"],
  },
  {
    id: "team-tomas-lindholm",
    url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1000&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/dramatic-headshot",
    category: "team",
    aspect: "portrait",
    targetW: 800,
    targetH: 1000,
    alt: "Studio portrait of Tomas Lindholm, Film Director",
    focalPoint: "50% 20%",
    routes: ["/about", "/team", "/team/tomas-lindholm"],
  },
  {
    id: "office-los-angeles",
    url: "https://images.unsplash.com/photo-1741447419544-f760c35742d4?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/a-modern-minimalist-building-with-strong-shadows-PbPOTwPjoLc",
    category: "offices",
    aspect: "landscape",
    targetW: 1400,
    targetH: 875,
    alt: "Minimalist architectural studio facade in Los Angeles with dramatic shadows",
    focalPoint: "50% 50%",
    routes: ["/about", "/contact"],
  },
  {
    id: "office-london",
    url: "https://images.unsplash.com/photo-1679939909076-b1e3ae070aef?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/empty-cinema-hall-with-red-lighting-and-seats-i9QI5bXDXmc",
    category: "offices",
    aspect: "landscape",
    targetW: 1400,
    targetH: 875,
    alt: "Private screening room inside the London production house",
    focalPoint: "50% 50%",
    routes: ["/about", "/contact"],
  },
  {
    id: "office-tokyo",
    url: "https://images.unsplash.com/photo-1764983431260-2d973a3d6d64?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/modern-skyscrapers-rise-above-a-city-waterfront-pQ-_5Jy3mes",
    category: "offices",
    aspect: "landscape",
    targetW: 1400,
    targetH: 875,
    alt: "High-rise waterfront architecture near the Tokyo finishing suite",
    focalPoint: "50% 45%",
    routes: ["/about", "/contact"],
  },
  {
    id: "journal-lighting-rig",
    url: "https://images.unsplash.com/photo-1574304904744-2e6919c5a2a9?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/black-professional-video-camera-w3FkreIe4ho",
    category: "journal",
    aspect: "landscape",
    targetW: 1400,
    targetH: 875,
    alt: "Close-up of matte black cinema camera body prepared for location shoot",
    focalPoint: "50% 50%",
    routes: ["/journal"],
  },
  {
    id: "journal-location-sound",
    url: "https://images.unsplash.com/photo-1476136236990-838240be4859?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/a-microphone-on-a-stand-with-a-blue-background-Bdc59feJOp4",
    category: "journal",
    aspect: "landscape",
    targetW: 1400,
    targetH: 875,
    alt: "Studio condenser microphone illuminated by cool atmospheric backlight",
    focalPoint: "50% 40%",
    routes: ["/journal"],
  },
  {
    id: "journal-production-board",
    url: "https://images.unsplash.com/photo-1762859370515-dfddfb7fe1d6?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/professional-video-camera-on-a-tripod-c-qADAulFdE",
    category: "journal",
    aspect: "landscape",
    targetW: 1400,
    targetH: 875,
    alt: "Professional video camera locked on tripod during pre-light rehearsal",
    focalPoint: "50% 50%",
    routes: ["/journal"],
  },
  {
    id: "bts-extra-1",
    url: "https://images.unsplash.com/photo-1550524756-d07d631274cc?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/modern-audio-mixing-console-with-illuminated-controls-and-faders-uo5cF3A_OP8",
    category: "journal",
    aspect: "landscape",
    targetW: 1400,
    targetH: 875,
    alt: "Audio fader console during final theatrical stem mix",
    focalPoint: "50% 50%",
    routes: ["/about", "/journal"],
  },
  {
    id: "bts-extra-2",
    url: "https://images.unsplash.com/photo-1591775667978-2222e699c77a?w=1600&q=85&auto=format&fit=crop",
    sourcePage: "https://unsplash.com/photos/home-studio-desk-with-audio-mixers-v_1lrLKtZqM",
    category: "journal",
    aspect: "landscape",
    targetW: 1400,
    targetH: 875,
    alt: "Compact finishing desk with audio mixers and monitoring hardware",
    focalPoint: "50% 50%",
    routes: ["/about", "/journal"],
  },
];

async function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

async function downloadBuffer(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "SlatehouseAssetFetcher/1.0" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  const arrayBuf = await res.arrayBuffer();
  return Buffer.from(arrayBuf);
}

async function main() {
  await ensureDir(ORIGINALS_DIR);
  await ensureDir(OPTIMIZED_DIR);
  await ensureDir(path.dirname(MANIFEST_PATH));

  const seenHashes = new Set();
  const manifestRecords = [];
  let failures = 0;

  for (const item of ASSETS) {
    try {
      const originalPath = path.join(ORIGINALS_DIR, `${item.id}.jpg`);
      let rawBuf;
      if (fs.existsSync(originalPath) && fs.statSync(originalPath).size > 10000) {
        rawBuf = fs.readFileSync(originalPath);
      } else {
        rawBuf = await downloadBuffer(item.url);
        fs.writeFileSync(originalPath, rawBuf);
      }

      const checksum = sha256(rawBuf);
      const isDuplicate = seenHashes.has(checksum);
      seenHashes.add(checksum);

      const outWebp = path.join(OPTIMIZED_DIR, `${item.id}.webp`);
      const outSmWebp = path.join(OPTIMIZED_DIR, `${item.id}-sm.webp`);

      await sharp(rawBuf)
        .rotate()
        .resize(item.targetW, item.targetH, {
          fit: "cover",
          position: item.aspect === "portrait" ? "north" : "center",
        })
        .webp({ quality: 82 })
        .toFile(outWebp);

      await sharp(rawBuf)
        .rotate()
        .resize(Math.round(item.targetW / 2), Math.round(item.targetH / 2), {
          fit: "cover",
          position: item.aspect === "portrait" ? "north" : "center",
        })
        .webp({ quality: 78 })
        .toFile(outSmWebp);

      const stat = fs.statSync(outWebp);
      const smStat = fs.statSync(outSmWebp);

      manifestRecords.push({
        assetId: item.id,
        localPath: `/assets/optimized/${item.id}.webp`,
        source: item.sourcePage,
        sourceUrl: item.url,
        mediaType: "image/webp",
        ownership: "Third-party free stock (Unsplash License)",
        license: "Unsplash License (https://unsplash.com/license)",
        attribution: "Unsplash photographer (see source URL)",
        width: item.targetW,
        height: item.targetH,
        aspectRatio: item.aspect === "portrait" ? "4 / 5" : `${item.targetW} / ${item.targetH}`,
        fileSize: stat.size,
        checksum,
        altText: item.alt,
        focalPoint: item.focalPoint,
        usageRoutes: item.routes,
        usageComponents: ["MediaFrame"],
        originalFile: `/assets/originals/${item.id}.jpg`,
        optimizedVariants: [
          { path: `/assets/optimized/${item.id}.webp`, width: item.targetW, height: item.targetH, size: stat.size },
          { path: `/assets/optimized/${item.id}-sm.webp`, width: Math.round(item.targetW / 2), height: Math.round(item.targetH / 2), size: smStat.size },
        ],
        validationStatus: isDuplicate ? "duplicate-warning" : "verified",
      });
      console.log(`OK ${item.id} (${Math.round(stat.size / 1024)} KB)`);
    } catch (err) {
      failures++;
      console.error(`FAIL ${item.id}: ${err.message}`);
      manifestRecords.push({
        assetId: item.id,
        localPath: `/assets/optimized/${item.id}.webp`,
        source: item.sourcePage,
        validationStatus: `failed: ${err.message}`,
      });
    }
  }

  fs.writeFileSync(
    MANIFEST_PATH,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        totalAssets: manifestRecords.length,
        verifiedAssets: manifestRecords.filter((r) => r.validationStatus === "verified").length,
        failedAssets: failures,
        assets: manifestRecords,
      },
      null,
      2
    )
  );
  console.log(`Done. Verified: ${manifestRecords.length - failures}/${manifestRecords.length}`);
}

main();
