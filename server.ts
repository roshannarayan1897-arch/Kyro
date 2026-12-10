import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-4-hydrogen';
const PROBE_TIMEOUT_MS = 15000;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function parseJsonResponse(rawText: string): Record<string, unknown> {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned) as Record<string, unknown>;
}

interface FormattedGeminiError {
  httpStatus: number;
  code: string;
  reason: string;
  detail: string;
}

function formatGeminiError(err: unknown): FormattedGeminiError {
  const errObj = (err && typeof err === 'object' ? err : {}) as {
    status?: number;
    statusCode?: number;
    code?: string;
    message?: string;
    cause?: { code?: string; message?: string };
  };

  let rawMessage =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
        ? err
        : 'Unknown Gemini API error';

  // Extract nested Google API JSON error payload if present inside message
  let apiStatus = errObj.status || errObj.statusCode || 0;
  let apiStatusText = '';
  let conciseMessage = rawMessage;

  const jsonStart = rawMessage.indexOf('{');
  if (jsonStart !== -1) {
    try {
      const parsed = JSON.parse(rawMessage.slice(jsonStart)) as {
        error?: { code?: number; message?: string; status?: string };
      };
      if (parsed?.error) {
        if (parsed.error.code && !apiStatus) apiStatus = parsed.error.code;
        if (parsed.error.status) apiStatusText = parsed.error.status;
        if (parsed.error.message) conciseMessage = parsed.error.message;
      }
    } catch {
      // Keep original message
    }
  }

  conciseMessage = conciseMessage.replace(/\s+/g, ' ').trim();
  if (conciseMessage.length > 180) {
    conciseMessage = `${conciseMessage.slice(0, 177)}...`;
  }

  const lower = `${rawMessage} ${conciseMessage} ${apiStatusText}`.toLowerCase();
  const netCode = errObj.cause?.code || errObj.code || '';

  if (
    apiStatus === 400 &&
    (lower.includes('api key') || lower.includes('api_key_invalid'))
  ) {
    return {
      httpStatus: 400,
      code: 'API_KEY_INVALID',
      reason: 'Invalid Gemini API key (400). Verify GEMINI_API_KEY in Settings > Secrets.',
      detail: conciseMessage,
    };
  }

  if (
    apiStatus === 401 ||
    apiStatus === 403 ||
    lower.includes('permission_denied') ||
    lower.includes('unauthenticated')
  ) {
    return {
      httpStatus: apiStatus === 401 ? 401 : 403,
      code: 'PERMISSION_DENIED',
      reason: `Gemini API access denied (${apiStatus || 403}). Verify API key permissions in Settings > Secrets.`,
      detail: conciseMessage,
    };
  }

  if (
    apiStatus === 429 ||
    lower.includes('resource_exhausted') ||
    lower.includes('quota') ||
    lower.includes('rate limit')
  ) {
    return {
      httpStatus: 429,
      code: 'QUOTA_EXCEEDED',
      reason: 'Gemini API quota or rate limit exceeded (429 RESOURCE_EXHAUSTED).',
      detail: conciseMessage,
    };
  }

  if (apiStatus === 404 || lower.includes('not_found')) {
    return {
      httpStatus: 404,
      code: 'MODEL_NOT_FOUND',
      reason: `Gemini model "${GEMINI_MODEL}" not found or unsupported (404 NOT_FOUND).`,
      detail: conciseMessage,
    };
  }

  if (
    lower.includes('timed out') ||
    lower.includes('timeout') ||
    lower.includes('aborterror') ||
    netCode === 'ETIMEDOUT' ||
    netCode === 'UND_ERR_CONNECT_TIMEOUT'
  ) {
    return {
      httpStatus: 504,
      code: 'NETWORK_TIMEOUT',
      reason: 'Gemini API request timed out (network latency or upstream delay).',
      detail: conciseMessage,
    };
  }

  if (
    lower.includes('fetch failed') ||
    lower.includes('network') ||
    ['ENOTFOUND', 'ECONNREFUSED', 'ECONNRESET', 'EAI_AGAIN', 'EHOSTUNREACH'].includes(netCode)
  ) {
    return {
      httpStatus: 502,
      code: 'NETWORK_BLOCKED',
      reason: `Network connection to Gemini API failed or is blocked${netCode ? ` (${netCode})` : ''}.`,
      detail: conciseMessage,
    };
  }

  if (err instanceof SyntaxError || lower.includes('empty response')) {
    return {
      httpStatus: 502,
      code: 'MODEL_OUTPUT_ERROR',
      reason: 'Gemini returned an empty or malformed JSON response.',
      detail: conciseMessage,
    };
  }

  if (apiStatus === 400) {
    return {
      httpStatus: 400,
      code: 'INVALID_REQUEST',
      reason: `Gemini rejected the request (400): ${conciseMessage}`,
      detail: conciseMessage,
    };
  }

  return {
    httpStatus: apiStatus >= 400 && apiStatus < 600 ? apiStatus : 502,
    code: 'GEMINI_ERROR',
    reason: `Gemini API error${apiStatus ? ` (${apiStatus})` : ''}: ${conciseMessage}`,
    detail: conciseMessage,
  };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', async (req: Request, res: Response) => {
    const shouldProbe = req.query.probe === 'true' || req.query.probe === '1';
    const client = getGeminiClient();

    if (!client) {
      res.json({
        status: 'ok',
        geminiAvailable: false,
        liveTested: shouldProbe,
        errorCode: 'GEMINI_NOT_CONFIGURED',
        reason: 'Missing GEMINI_API_KEY in server Secrets environment.',
        model: GEMINI_MODEL,
        checkedAt: new Date().toISOString(),
      });
      return;
    }

    if (!shouldProbe) {
      res.json({
        status: 'ok',
        geminiAvailable: true,
        liveTested: false,
        reason: 'GEMINI_API_KEY detected in server environment. Click Recheck to run a live model test.',
        model: GEMINI_MODEL,
        checkedAt: new Date().toISOString(),
      });
      return;
    }

    const start = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      const probePromise = client.models.generateContent({
        model: GEMINI_MODEL,
        contents: 'Ping.',
        config: {
          systemInstruction: 'Reply strictly with the single word OK.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const timeoutPromise = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error(`Gemini health probe timed out after ${PROBE_TIMEOUT_MS / 1000}s.`));
        }, PROBE_TIMEOUT_MS);
      });

      const response = await Promise.race([probePromise, timeoutPromise]);
      const latencyMs = Date.now() - start;
      const reply = response.text?.trim();
      if (!reply) {
        throw new Error('Empty response from Gemini model during health probe.');
      }

      res.json({
        status: 'ok',
        geminiAvailable: true,
        liveTested: true,
        latencyMs,
        model: GEMINI_MODEL,
        reason: `Live Gemini probe succeeded (${latencyMs} ms).`,
        checkedAt: new Date().toISOString(),
      });
    } catch (err: unknown) {
      const latencyMs = Date.now() - start;
      const formatted = formatGeminiError(err);
      res.json({
        status: 'ok',
        geminiAvailable: false,
        liveTested: true,
        latencyMs,
        errorCode: formatted.code,
        reason: formatted.reason,
        detail: formatted.detail,
        model: GEMINI_MODEL,
        checkedAt: new Date().toISOString(),
      });
    } finally {
      if (timer) clearTimeout(timer);
    }
  });

  app.post('/api/classify', async (req: Request, res: Response) => {
    const client = getGeminiClient();
    if (!client) {
      res.status(503).json({
        error: 'GEMINI_NOT_CONFIGURED',
        message: 'Missing GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    try {
      const { agency, modality, description, candidateRules } = req.body as {
        agency: string;
        modality: string;
        description: string;
        candidateRules: Array<{
          code: string;
          title: string;
          description: string;
          conditionQuestion: string;
        }>;
      };

      if (!description || !Array.isArray(candidateRules) || candidateRules.length === 0) {
        res.status(400).json({ error: 'INVALID_REQUEST', message: 'Description and candidateRules are required.' });
        return;
      }

      const candidateSummary = candidateRules
        .map(
          (r) =>
            `- Code: ${r.code} | Title: ${r.title} | Condition (${agency}): ${r.conditionQuestion} | Summary: ${r.description}`
        )
        .join('\n');

      const response = await client.models.generateContent({
        model: GEMINI_MODEL,
        contents: `You are a Principal Biologics Regulatory Affairs Strategist specializing in ${agency} post-approval variations for ${modality}.

User Change Description:
"${description}"

Candidate Regulatory Sub-Codes (from verified taxonomy):
${candidateSummary}

Select the single best matching sub-code from the candidate list above. Also assess whether the description implies multiple simultaneous/bundled changes, and suggest whether the agency's primary binary condition ("Yes" or "No") and ICH Q5E comparability ("Yes" or "No") are implied as true or false from the text.`,
        config: {
          systemInstruction:
            'Be strictly grounded in the provided candidate sub-codes. Never invent a sub-code outside the candidate list. Return concise, authoritative regulatory reasoning.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              selectedCode: {
                type: Type.STRING,
                description: 'Exact code from candidateRules (e.g., B.I.a.2.a).',
              },
              confidenceRationale: {
                type: Type.STRING,
                description: '1-2 sentence explanation why this sub-code matches the CMC/administrative change.',
              },
              impliesBundling: {
                type: Type.BOOLEAN,
                description: 'True if multiple distinct post-approval changes are described simultaneously.',
              },
              suggestedPrimaryCondition: {
                type: Type.BOOLEAN,
                description: 'Suggested boolean answer to the selected rule agency conditionQuestion.',
              },
              suggestedIchQ5e: {
                type: Type.BOOLEAN,
                description: 'True if ICH Q5E comparability is planned/demonstrated or not contradicted.',
              },
            },
            required: [
              'selectedCode',
              'confidenceRationale',
              'impliesBundling',
              'suggestedPrimaryCondition',
              'suggestedIchQ5e',
            ],
          },
        },
      });

      const rawText = response.text;
      if (!rawText) {
        throw new Error('Empty response from Gemini model.');
      }

      const parsed = parseJsonResponse(rawText);
      res.json({ ...parsed, model: GEMINI_MODEL });
    } catch (err: unknown) {
      const formatted = formatGeminiError(err);
      res.status(formatted.httpStatus).json({
        error: formatted.code,
        message: formatted.reason,
        detail: formatted.detail,
      });
    }
  });

  app.post('/api/cover-letter', async (req: Request, res: Response) => {
    const client = getGeminiClient();
    if (!client) {
      res.status(503).json({
        error: 'GEMINI_NOT_CONFIGURED',
        message: 'Missing GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    try {
      const {
        agency,
        modality,
        description,
        ruleCode,
        ruleTitle,
        classification,
        subCode,
        timeline,
        implementationRule,
        sourceAttribution,
        conditionQuestion,
        answers,
        dossierChecklist,
        profile,
        detailLevel,
        addressee,
        bundlingNote,
      } = req.body;

      const prompt = `Draft a complete, submission-ready regulatory Cover Letter and ICH Q5E Scientific Comparability Rationale strictly tailored to ${agency}.

SUBMISSION METADATA:
- Agency Addressee:\n${addressee}
- Modality: ${modality}
- Product Name: ${profile?.productName || `[Approved ${modality} Product]`}
- MAH / Applicant: ${profile?.companyName || '[Marketing Authorization Holder]'}
- License No.: ${profile?.licenseNumber || '[License No.]'}
- Application / MA / BLA No.: ${profile?.applicationNumber || '[Application No.]'}
- Signatory: ${profile?.signatoryName || '[Head of Regulatory Affairs]'}, ${profile?.signatoryTitle || 'VP Regulatory Affairs'}

VERIFIED DETERMINATION & SOURCE ATTRIBUTION (MUST EMBED EXACTLY):
- Variation Code: ${ruleCode} (${ruleTitle})
- Exact Sub-Code & Classification: ${subCode} — ${classification}
- Implementation Rule & Timeline: ${implementationRule} (${timeline})
- Primary Regulation / Guidance Document: ${sourceAttribution.documentTitle}
- Exact Section / Clause: ${sourceAttribution.sectionClause}
- Regulatory Basis Excerpt: ${sourceAttribution.regulatoryExcerpt}
- Cross-Referenced ICH Guideline: ${sourceAttribution.ichReference}

USER INPUT & GUARDRAIL ANSWERS:
- User Change Description: "${description}"
- ${agency} Primary Condition: "${conditionQuestion}" -> Answered: ${answers.agencyPrimaryCondition ? 'YES' : 'NO'}
- ICH Q5E CQA Comparability Demonstrated: ${answers.ichQ5eComparability ? 'YES' : 'NO'}
- Concurrent Changes Flagged: ${answers.concurrentChanges ? 'YES' : 'NO'}
${bundlingNote ? `- Bundling / Grouping Consideration: ${bundlingNote}` : ''}

REQUIRED DOSSIER CHECKLIST:
${Array.isArray(dossierChecklist) ? dossierChecklist.map((c: string, i: number) => `${i + 1}. ${c}`).join('\n') : ''}

AGENCY FORMATTING RULES:
- If CDSCO: Address strictly to "The Drugs Controller General (India), CDSCO HQ, FDA Bhawan, New Delhi", cite NDCT Rules 2019 and exact sections of CDSCO Guidance for Industry on Post-Approval Changes in Biological Products, reference Form CT-21 and License No.
- If EMA: Format strictly as an "eCTD Module 1.0 Cover Letter", cite Commission Regulation (EC) No 1234/2008, exact variation sub-code (${subCode}), and ICH Q5E.
- If USFDA: Address strictly to "CDER / CBER Document Control Center", format as an "eCTD Module 1.2 Cover Letter (Form FDA 356h)", cite 21 CFR 601.12 and exact FDA guidance section numbers.

Tone: Authoritative, precise, formal regulatory CMC prose (${detailLevel === 'comprehensive' ? 'comprehensive scientific & comparability detail' : 'concise executive submission format'}). Plain text only (no markdown asterisks or bold symbols).`;

      const response = await client.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
          systemInstruction:
            'You are a senior Biologics Regulatory Affairs Director drafting official eCTD submission cover letters. Output clean plain-text formal correspondence without markdown syntax.',
        },
      });

      const letterText = response.text;
      if (!letterText) {
        throw new Error('Empty response from Gemini model.');
      }

      res.json({
        coverLetter: letterText.trim(),
        model: GEMINI_MODEL,
      });
    } catch (err: unknown) {
      const formatted = formatGeminiError(err);
      res.status(formatted.httpStatus).json({
        error: formatted.code,
        message: formatted.reason,
        detail: formatted.detail,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BioReg server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start BioReg server:', err);
  process.exit(1);
});
