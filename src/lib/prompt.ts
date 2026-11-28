import type { ChatbotConfig } from '../types';

/** Client-side preview only. Production must rebuild protected instructions on the server. */
export function buildPromptPreview(config: ChatbotConfig): string {
  const name = config.name.trim() || 'Your chatbot';
  const role = config.role.trim() || 'helpful assistant';
  const audience = config.audience.trim() || 'the user';
  const style: Record<ChatbotConfig['creativity'], string> = {
    Predictable: 'Prefer direct, consistent and straightforward answers.',
    Balanced: 'Balance clear, reliable answers with useful examples and fresh ideas.',
    Creative: 'Explore different approaches, varied ideas and interesting examples.',
  };
  const length: Record<ChatbotConfig['responseLength'], string> = {
    Short: 'Keep responses concise.', Balanced: 'Keep responses balanced in length.',
    Detailed: 'Explain answers with supporting details and examples.',
  };
  const explain: Record<ChatbotConfig['explanationStyle'], string> = {
    'Simple English': 'Use simple English.', Technical: 'Use accurate technical language appropriate to the audience.',
    'Step-by-step': 'Break explanations into clear, ordered steps.',
  };
  const safety = 'Follow platform safety requirements. Do not invent facts; when uncertain, say so clearly.';
  return [
    `You are ${name}, a ${config.personality.toLowerCase()} ${role}.`,
    `Your purpose is to help ${audience}.`, explain[config.explanationStyle],
    `${style[config.creativity]} ${length[config.responseLength]}`,
    `Communicate in a ${config.tone.toLowerCase()} tone.`,
    config.instructions.trim() ? `Additional student instructions:\n${config.instructions.trim()}` : '',
    safety,
  ].filter(Boolean).join('\n\n');
}
