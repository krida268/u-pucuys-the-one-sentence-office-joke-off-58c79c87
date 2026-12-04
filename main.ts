const { mkdirSync, writeFileSync } = await import("node:fs"); const { join } = await import("node:path"); const punchline = "The office fridge says to label your food, so my yogurt now has a name, a backstory, and legal representation.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkdirSync(outDir, { recursive: true }); writeFileSync(join(outDir, "entry.txt"), punchline, "utf8");
