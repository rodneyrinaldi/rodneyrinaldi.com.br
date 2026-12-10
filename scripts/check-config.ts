// Runs before every build: settings the site depends on must stay in place.
import { readFileSync } from "node:fs";

const problems: string[] = [];
const config = readFileSync("next.config.ts", "utf8");

if (!/devIndicators:\s*false/.test(config)) problems.push("next.config.ts: devIndicators precisa ser false.");
if (!/default-src 'self'/.test(config)) problems.push("next.config.ts: a CSP precisa de default-src 'self'.");
if (!/frame-ancestors 'none'/.test(config))
  problems.push("next.config.ts: a CSP precisa de frame-ancestors 'none'.");

if (problems.length) {
  console.error("Configuração com problemas:\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log("Configuração conferida.");
