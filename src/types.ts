export type Personality = 'Friendly' | 'Professional' | 'Creative' | 'Educational' | 'Funny' | 'Analytical';
export type Creativity = 'Predictable' | 'Balanced' | 'Creative';
export type ResponseLength = 'Short' | 'Balanced' | 'Detailed';
export type ExplanationStyle = 'Simple English' | 'Technical' | 'Step-by-step';
export type Tone = 'Friendly' | 'Professional' | 'Encouraging';

export interface ChatbotConfig {
  name: string; role: string; audience: string; personality: Personality;
  creativity: Creativity; responseLength: ResponseLength; explanationStyle: ExplanationStyle;
  tone: Tone; instructions: string;
}
export interface ChatMessage { id: string; role: 'user' | 'assistant'; content: string; createdAt: number; }
export interface LabSession {
  config: ChatbotConfig; presentationVisited: boolean; configured: boolean; tested: boolean;
  completed: boolean; messages: ChatMessage[];
}
export interface ChatRequest {
  sessionId: string; config: ChatbotConfig; message: string;
  history: Pick<ChatMessage, 'role' | 'content'>[];
}
