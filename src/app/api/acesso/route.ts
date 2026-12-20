// POST /api/acesso: counts one page opened or one home fold reached (D-027). Always answers 204, so a
// counting problem never reaches the visitor. The browser name is only read to skip bots and tell a phone.
import { countingEnabled, recordVisit } from "@/lib/analytics";
import { visitFrom } from "@/lib/visits";

const done = () => new Response(null, { status: 204 });

// Protection against floods: a ceiling for each server instance, with no look at who is asking.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 3000;
let windowStart = 0;
let counted = 0;

function overLimit(): boolean {
  const now = Date.now();
  if (now - windowStart > WINDOW_MS) [windowStart, counted] = [now, 0];
  counted += 1;
  return counted > LIMIT;
}

export async function POST(request: Request) {
  if (!countingEnabled()) return done();
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin") return done();

  try {
    const text = await request.text();
    if (text.length > 2000) return done();
    const visit = visitFrom(JSON.parse(text), request.headers.get("user-agent"));
    if (visit && !overLimit()) await recordVisit(visit);
  } catch (error) {
    // a malformed body is just ignored; anything else is worth a line in the server log
    if (!(error instanceof SyntaxError)) console.error(`[acesso] ${(error as Error).message}`);
  }
  return done();
}
