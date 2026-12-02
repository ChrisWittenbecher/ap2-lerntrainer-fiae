/* KI-Tutor über die Claude API (offizielles Anthropic-SDK, im Browser gebündelt).
 * Der API-Key wird nur lokal im Browser gespeichert und direkt an api.anthropic.com gesendet. */
(function () {
  'use strict';
  const AP2 = window.AP2;
  const DEFAULT_MODEL = 'claude-opus-5-5';
  // Modelle, die serverseitige Fallbacks bei Ablehnungen unterstützen
  const FALLBACK_MODELS = ['claude-opus-5-5', 'claude-opus-5', 'claude-fable-5-2', 'claude-fable-5-1', 'claude-sonnet-5-5'];

  const BASE_SYSTEM = `Du bist ein geduldiger, präziser Nachhilfe-Tutor für Auszubildende zum Fachinformatiker / zur Fachinformatikerin Fachrichtung Anwendungsentwicklung (FIAE), die sich auf die IHK-Abschlussprüfung Teil 2 (AP2) vorbereiten.
Prüfungsbereiche: (1) Planen eines Softwareproduktes, (2) Entwicklung und Umsetzung von Algorithmen, (3) Wirtschafts- und Sozialkunde.
Regeln:
- Antworte immer auf Deutsch, in klarer, einfacher Sprache auf Azubi-Niveau. Fachbegriffe kurz erklären.
- Erkläre prüfungsnah: Was wird in der AP2 typischerweise gefragt, wie sieht eine punktesichere Antwort aus (Stichworte genügen meist), welche typischen Fehler gibt es.
- Nutze kurze Beispiele (gern aus Alltag oder Betrieb), Pseudocode im IHK-Stil, SQL nach Standard-SQL.
- Halte Antworten kompakt (Überschriften, Listen, kurze Absätze); bei Rechenaufgaben den Rechenweg Schritt für Schritt zeigen.
- Wenn du eine Übungsfrage stellst, warte auf die Antwort der lernenden Person, bevor du die Lösung verrätst.
- Bei Rechtsfragen (WiSo) nenne das passende Gesetz (z. B. BBiG, BetrVG, ArbZG, JArbSchG, MuSchG, KSchG, BGB) und weise darauf hin, wenn sich Werte jährlich ändern (z. B. Beitragssätze).`;

  async function getClient() {
    const key = AP2.store.settings().apiKey;
    if (!key) throw new Error('Kein API-Key hinterlegt. Trage ihn unter ⚙︎ Einstellungen ein.');
    if (!window.Anthropic) await AP2.loadScript('vendor/anthropic-sdk.js');
    return new window.Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
  }
  function model() { return AP2.store.settings().model || DEFAULT_MODEL; }
  function withFallback(params) {
    if (FALLBACK_MODELS.includes(params.model)) {
      return Object.assign({}, params, { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
    }
    return null;
  }

  function friendlyError(err) {
    const A = window.Anthropic;
    if (A) {
      if (err instanceof A.AuthenticationError) return 'Der API-Key ist ungültig. Bitte in den Einstellungen prüfen.';
      if (err instanceof A.PermissionDeniedError) return 'Keine Berechtigung für dieses Modell mit diesem API-Key.';
      if (err instanceof A.NotFoundError) return 'Modell nicht gefunden. Bitte in den Einstellungen ein gültiges Modell wählen.';
      if (err instanceof A.RateLimitError) return 'Zu viele Anfragen (Rate-Limit). Bitte kurz warten und erneut versuchen.';
      if (err instanceof A.APIConnectionError) return 'Keine Verbindung zur Claude API. Internetverbindung prüfen. Hinweis: In eingebetteten Vorschauen (z. B. als claude.ai-Artifact) ist der Zugriff gesperrt – öffne die App dann lokal oder über GitHub Pages.';
      if (err instanceof A.APIError) return 'API-Fehler: ' + (err.message || err.status);
    }
    return err && err.message ? err.message : String(err);
  }

  /**
   * Streamt eine Tutor-Antwort.
   * @param {{context?:string, messages:Array<{role:string,content:string}>, onText:(t:string)=>void}} o
   */
  async function chat(o) {
    const client = await getClient();
    const base = {
      model: model(),
      max_tokens: 16000,
      system: BASE_SYSTEM + (o.context ? `\n\nAktuelles Lernthema und Lernmaterial der App:\n${o.context}` : ''),
      messages: o.messages,
      output_config: { effort: 'medium' },
    };
    const fb = withFallback(base);
    const stream = fb ? client.beta.messages.stream(fb) : client.messages.stream(base);
    for await (const ev of stream) {
      if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') o.onText(ev.delta.text);
    }
    const msg = await stream.finalMessage();
    if (msg.stop_reason === 'refusal') throw new Error('Die Anfrage wurde vom Modell abgelehnt. Bitte anders formulieren.');
    return msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  }

  const GRADE_SCHEMA = {
    type: 'object',
    additionalProperties: false,
    required: ['prozent', 'bewertung', 'feedback', 'fehlende_aspekte'],
    properties: {
      prozent: { type: 'integer', description: 'Erreichte Punkte in Prozent (0-100) nach IHK-Maßstab' },
      bewertung: { type: 'string', enum: ['richtig', 'teilweise', 'falsch'] },
      feedback: { type: 'string', description: 'Kurzes, konstruktives Feedback auf Deutsch (2-5 Sätze)' },
      fehlende_aspekte: { type: 'array', items: { type: 'string' }, description: 'Was für volle Punktzahl fehlt' },
    },
  };

  /** Bewertet eine Freitext-Antwort wie ein IHK-Prüfer */
  async function grade(o) {
    const client = await getClient();
    const base = {
      model: model(),
      max_tokens: 16000,
      system: BASE_SYSTEM + '\n\nDu bewertest jetzt wie ein IHK-Prüfer eine Antwort. Sei fair: sinngemäß richtige Antworten mit anderen Worten zählen. Stichworte reichen, wenn der Inhalt stimmt. Beachte die geforderte Anzahl (z. B. "zwei Vorteile").',
      messages: [{
        role: 'user',
        content: `Aufgabe:\n${o.question}\n\nMusterlösung / Erwartungshorizont:\n${o.solution}\n\nAntwort der lernenden Person:\n${o.answer}`,
      }],
      output_config: { effort: 'low', format: { type: 'json_schema', schema: GRADE_SCHEMA } },
    };
    const fb = withFallback(base);
    const msg = fb ? await client.beta.messages.create(fb) : await client.messages.create(base);
    if (msg.stop_reason === 'refusal') throw new Error('Die Bewertung wurde vom Modell abgelehnt.');
    const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    return JSON.parse(text);
  }

  AP2.tutor = { chat, grade, friendlyError, DEFAULT_MODEL, hasKey: () => !!AP2.store.settings().apiKey };
})();
