/**
 * Lightweight rubric scorer for prompt_duel challenges.
 * No AI call — keyword + structure heuristics per rubric line.
 * Hook for a richer AI-powered scorer can replace scorePrompt() later.
 */

export type RubricResult = { criterion: string; hit: boolean };

const NUMBER_WORDS = /\b(one|two|three|four|five|\d+)\b/i;

function keywordsFor(criterion: string): RegExp[] {
  const c = criterion.toLowerCase();
  const rules: Array<[RegExp, RegExp[]]> = [
    [/budget|price|cost|\$/, [/\$\s?\d|\bunder\b|\bbudget\b|\bdollars?\b|\bcheap\b/i]],
    [/interest|topic|subject|likes/, [/[a-z]{4,}/i]],
    [/quantity|how many|number of|count/, [NUMBER_WORDS]],
    [/format|bullet|list|structure/, [/\blist\b|\bbullet|\bsteps?\b|\btable\b|\bparagraph|\bformat\b|\bemail\b|\bcaption\b/i]],
    [/length|word|sentence/, [/\b\d+\s?(word|sentence|line|paragraph|character)/i, /\bshort\b|\bbrief\b|\blong\b/i]],
    [/tone|style|voice|funny/, [/\btone\b|\bfunny\b|\bcasual\b|\bformal\b|\bfriendly\b|\bserious\b|\bsimple\b|\bstyle\b/i]],
    [/audience|who|age|grade|reader/, [/\b\d{1,2}[- ]?(year|yr)/i, /\bfor (my|a|an|the)\b|\baudience\b|\bteen|\bgrade\b|\bbeginner|\bkid/i]],
    [/context|background|detail|situation|explain what/, [/\bbecause\b|\bi'm\b|\bi am\b|\bmy\b|\bfor\b/i]],
    [/example|sample|few.?shot/, [/\bexample\b|\blike this\b|\be\.g\.|\bfor instance\b|\bsample\b/i]],
    [/step|break/, [/\bstep\b|\bfirst\b|\bthen\b|\bbreak\b|\d\./i]],
    [/source|cite|check|fact/, [/\bsource|\bcite|\blink|\bcheck\b/i]],
    [/private|personal|safe|password|address/, [/^(?!.*(password|address|phone number|credit card)).*$/i]],
  ];
  for (const [match, res] of rules) if (match.test(c)) return res;
  return [/[a-z]{5,}/i];
}

export function scorePrompt(
  input: string,
  rubric: string[],
): { results: RubricResult[]; hits: number; passed: boolean } {
  const text = input.trim();
  const words = text.split(/\s+/).filter(Boolean).length;

  const results = rubric.map((criterion) => {
    if (words < 5) return { criterion, hit: false };
    const hit = keywordsFor(criterion).some((re) => re.test(text));
    return { criterion, hit };
  });

  const hits = results.filter((r) => r.hit).length;
  const needed = Math.ceil(rubric.length * 0.6);
  return { results, hits, passed: words >= 8 && hits >= needed };
}

export function estimateTokens(text: string): number {
  return Math.max(1, Math.round(text.trim().length / 4));
}
