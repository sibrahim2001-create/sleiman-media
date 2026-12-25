import { EMAIL_MUSTER, MELDUNGEN } from "@/lib/analyse/anfrage";

export const dynamic = "force-dynamic";

const MAX_ZEICHEN = 100_000;
const ZEITLIMIT_MS = 10_000;

const antworte = (status, meldung) =>
  Response.json({ ok: status === 200, meldung }, { status });

function formularZiel() {
  try {
    const ziel = new URL(process.env.FORM_ENDPOINT);
    return ["http:", "https:"].includes(ziel.protocol) ? ziel : null;
  } catch {
    return null;
  }
}

// Leitet die Anfrage an FORM_ENDPOINT weiter. Es wird hier nichts gespeichert.
export async function POST(request) {
  const text = await request.text();
  if (text.length > MAX_ZEICHEN) {
    return antworte(413, "Die Anfrage ist zu groß.");
  }
  let anfrage;
  try {
    anfrage = JSON.parse(text);
  } catch {
    return antworte(400, "Die Anfrage ist ungültig.");
  }
  if (!EMAIL_MUSTER.test(anfrage?.email ?? "")) {
    return antworte(400, "Bitte geben Sie eine gültige E-Mail-Adresse an.");
  }
  if (anfrage.einwilligung !== true) {
    return antworte(400, "Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.");
  }

  const ziel = formularZiel();
  if (!ziel) {
    return antworte(503, MELDUNGEN.nichtEingerichtet);
  }
  try {
    const antwort = await fetch(ziel, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(anfrage),
      signal: AbortSignal.timeout(ZEITLIMIT_MS),
    });
    if (antwort.ok) {
      return antworte(200, "Ihre Anfrage wurde übermittelt.");
    }
    console.error(`FORM_ENDPOINT antwortete mit Status ${antwort.status}`);
  } catch (error) {
    console.error(`FORM_ENDPOINT nicht erreichbar: ${error.name}`);
  }
  return antworte(502, MELDUNGEN.fehlgeschlagen);
}
