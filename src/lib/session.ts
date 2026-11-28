import { SESSION_STORAGE_KEY } from '../config';
import type { ChatbotConfig, LabSession } from '../types';

export const defaultConfig: ChatbotConfig = {
  name: '', role: '', audience: '', personality: 'Friendly', creativity: 'Balanced',
  responseLength: 'Balanced', explanationStyle: 'Simple English', tone: 'Friendly', instructions: '',
};
export const emptySession = (): LabSession => ({
  config: { ...defaultConfig }, presentationVisited: false, configured: false,
  tested: false, completed: false, messages: [],
});
export function readSession(): LabSession {
  try {
    const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (stored) return { ...emptySession(), ...JSON.parse(stored) as Partial<LabSession> };
  } catch { /* Start clean if storage is unavailable or malformed. */ }
  return emptySession();
}
export function writeSession(session: LabSession): void {
  try { sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session)); } catch { /* In-memory session remains usable. */ }
}
export function clearSession(): void {
  try { sessionStorage.removeItem(SESSION_STORAGE_KEY); } catch { /* Ignore unavailable storage. */ }
}
