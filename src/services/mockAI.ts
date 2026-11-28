import type { ChatRequest } from '../types';

/** Demonstration-only responder. Replace this adapter with a protected backend call later. */
export async function sendMockMessage(request: ChatRequest): Promise<string> {
  await new Promise((resolve) => window.setTimeout(resolve, 650));
  const { config, message } = request;
  const text = message.toLowerCase();
  let response: string;
  if (/^(hi|hello|hey)\b/.test(text)) {
    response = `Hello! I'm ${config.name || 'your AI assistant'}. I'm here to help with ${config.role || 'your questions'}. What would you like to explore?`;
  } else if (text.includes('explain') || text.includes('how') || text.includes('what is')) {
    response = `Let's explore that together. You asked: “${message.trim()}”\n\nAs your ${config.personality.toLowerCase()} ${config.role || 'assistant'}, I would help ${config.audience || 'you'} understand this${config.explanationStyle === 'Step-by-step' ? ' one step at a time' : ' in a clear way'}.\n\nIn a live AI experience, a model would now generate a response guided by your instructions. This is a sample response for the lab demonstration.`;
  } else {
    response = `Thanks for sharing that. As ${config.name || 'your chatbot'}, I would respond in a ${config.tone.toLowerCase()} tone and focus on ${config.role || 'helping you'}.\n\nThis demonstration response is shaped by your configuration. A real AI model is not connected in this version.`;
  }
  return response;
}
