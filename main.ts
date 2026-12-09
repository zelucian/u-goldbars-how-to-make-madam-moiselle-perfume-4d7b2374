// The pyramid opens bright and citrus-clean, so the top notes go in first and lightest.
// Rose and jasmine form the floral heart, softened by powdery mimosa and creamy ylang ylang.
// The base anchors everything: earthy patchouli and vetiver beneath warm vanilla and tonka.
// Opoponax and white musk leave the resinous, skin-like trail this scent is remembered for.
// Blending is only half the work; four quiet weeks of dark maceration slowly marry the layers into one seamless perfume.
// Drops are counted per note so the balance stays faithful to the original proportions.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "In 10ml perfumer's alcohol, oils: top orange4 mandarin3 bergamot3 orange blossom2; heart Turkish rose4 jasmine3 ylang ylang2 mimosa2; base patchouli2 white musk3 vanilla3 vetiver1 tonka2 opoponax1 drops. Macerate 4wk dark, shake daily. Patch-test first; flammable, never ingest.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
