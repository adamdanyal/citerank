/** One question of the report, with what each AI tool's latest answer did. */
export interface FreeReportQuestion {
  id: string;
  text: string;
  /** By AI tool: whether its latest answer named the brand. A tool that has not answered yet is absent. */
  named: Record<string, boolean>;
  /** The competitor these answers named most, when they named one. */
  instead: string | null;
}

/**
 * A brand's report (ours): its latest answer to each question on each AI
 * tool, counted. Every figure is a count of stored answers, so it reads the
 * same as the rows on Prompts and Mentions.
 */
export interface FreeReport {
  brandId: string;
  /** Latest answers on hand: one for each question on each AI tool. */
  answers: number;
  /** How many of them name the brand. */
  named: number;
  /** The same two counts for each AI tool, in the order the tools first answered. */
  tools: { platform: string; answers: number; named: number }[];
  /** Competitors by how many of the answers name them, most first. */
  rivals: { name: string; answers: number }[];
  /** The brand's place among the brands these answers named: 1 when no competitor was named in more. */
  rank: number;
  /** How many brands the answers named: the competitors named at least once, and the brand itself. */
  brandsNamed: number;
  /** The questions: those no tool named the brand in come first. */
  questions: FreeReportQuestion[];
  /** When the newest of the answers was stored. */
  checkedAt: string | null;
}

/** A stored answer, as the report reads it. */
export interface ReportAnswer {
  prompt_id: string;
  platform: string;
  mention_count: number | null;
  competitor_mentions: unknown;
  created_at: string;
}

const TOP_RIVALS = 5;

/** One question's answers while they are counted: who each tool named. */
interface QuestionCount {
  named: Record<string, boolean>;
  rivals: Map<string, number>;
}

/** The competitors one answer named, each with how often. */
function rivalsIn(mentions: unknown): { name: string; count: number }[] {
  if (!Array.isArray(mentions)) return [];
  const found: { name: string; count: number }[] = [];
  for (const entry of mentions) {
    if (!entry || typeof entry !== 'object') continue;
    const { name, mention_count: count } = entry as { name?: unknown; mention_count?: unknown };
    if (typeof name !== 'string' || !name) continue;
    const times = typeof count === 'number' ? count : 0;
    if (times > 0) found.push({ name, count: times });
  }
  return found;
}

/**
 * Counts a brand's answers into its report. `answers` come newest first;
 * `texts` holds each question's words by its id, and a question without
 * words (deleted since) is left out of the list of questions.
 */
export function buildFreeReport(
  brandId: string,
  answers: ReportAnswer[],
  texts: Map<string, string>,
): FreeReport {
  // Newest first, so the first answer met for a question on a tool is its latest.
  const latest = new Map<string, ReportAnswer>();
  for (const answer of answers) {
    const key = `${answer.prompt_id}:${answer.platform}`;
    if (!latest.has(key)) latest.set(key, answer);
  }

  const tools = new Map<string, { platform: string; answers: number; named: number }>();
  const rivalAnswers = new Map<string, number>();
  const byQuestion = new Map<string, QuestionCount>();
  let named = 0;
  // Oldest first here, so the tools keep the order they first answered in.
  for (const answer of [...latest.values()].reverse()) {
    const wasNamed = (answer.mention_count ?? 0) > 0;
    if (wasNamed) named += 1;
    const tool = tools.get(answer.platform) ?? { platform: answer.platform, answers: 0, named: 0 };
    tool.answers += 1;
    if (wasNamed) tool.named += 1;
    tools.set(answer.platform, tool);

    const question: QuestionCount = byQuestion.get(answer.prompt_id) ?? {
      named: {},
      rivals: new Map(),
    };
    question.named[answer.platform] = wasNamed;
    for (const rival of rivalsIn(answer.competitor_mentions)) {
      rivalAnswers.set(rival.name, (rivalAnswers.get(rival.name) ?? 0) + 1);
      question.rivals.set(rival.name, (question.rivals.get(rival.name) ?? 0) + rival.count);
    }
    byQuestion.set(answer.prompt_id, question);
  }

  const questions: FreeReportQuestion[] = [];
  for (const [id, question] of byQuestion) {
    const text = texts.get(id);
    if (text === undefined) continue;
    const top = [...question.rivals.entries()].sort((a, b) => b[1] - a[1])[0];
    questions.push({ id, text, named: question.named, instead: top ? top[0] : null });
  }
  const timesNamed = (question: FreeReportQuestion) =>
    Object.values(question.named).filter(Boolean).length;
  questions.sort((a, b) => timesNamed(a) - timesNamed(b) || a.text.localeCompare(b.text));

  const rivals = [...rivalAnswers.entries()]
    .map(([name, count]) => ({ name, answers: count }))
    .sort((a, b) => b.answers - a.answers || a.name.localeCompare(b.name));

  return {
    brandId,
    answers: latest.size,
    named,
    tools: [...tools.values()],
    rivals: rivals.slice(0, TOP_RIVALS),
    rank: 1 + rivals.filter((rival) => rival.answers > named).length,
    brandsNamed: rivals.length + 1,
    questions,
    checkedAt: answers[0]?.created_at ?? null,
  };
}
