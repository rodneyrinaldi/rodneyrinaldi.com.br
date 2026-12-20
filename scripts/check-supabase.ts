// npm run supabase:check: tests the real connection, read only. Prints no address, key or data.
import { existsSync } from "node:fs";
import { checkConnection } from "../src/lib/supabase.ts";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const { ok, message } = await checkConnection();
console[ok ? "log" : "error"](message);
process.exitCode = ok ? 0 : 1;
