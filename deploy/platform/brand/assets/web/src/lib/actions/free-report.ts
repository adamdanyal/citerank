'use server';

import { buildFreeReport, type FreeReport, type ReportAnswer } from '@/lib/billing/free-report';
import { dbClient } from '@/lib/supabase/scoped';

/** Answers read at a time, newest first: a first check is fifty, a large brand's day a few hundred. */
const ANSWERS_READ = 1000;
const IDS_PER_READ = 80;

/**
 * Reads the report for a brand the caller may see: the caller's own database
 * client reads the rows, so another workspace's brand comes back empty.
 */
export async function getFreeReport(brandId: string): Promise<FreeReport> {
  const supabase = await dbClient();
  const { data, error } = await supabase
    .from('prompt_results')
    .select('prompt_id, platform, mention_count, competitor_mentions, created_at')
    .eq('brand_id', brandId)
    .order('created_at', { ascending: false })
    .limit(ANSWERS_READ);
  if (error) throw new Error(error.message);
  const answers = (data ?? []) as unknown as ReportAnswer[];

  const ids = [...new Set(answers.map((answer) => answer.prompt_id))];
  const texts = new Map<string, string>();
  for (let from = 0; from < ids.length; from += IDS_PER_READ) {
    const { data: prompts, error: promptsError } = await supabase
      .from('prompts')
      .select('id, text')
      .in('id', ids.slice(from, from + IDS_PER_READ));
    if (promptsError) throw new Error(promptsError.message);
    for (const prompt of (prompts ?? []) as unknown as { id: string; text: string }[]) {
      texts.set(prompt.id, prompt.text);
    }
  }

  return buildFreeReport(brandId, answers, texts);
}
