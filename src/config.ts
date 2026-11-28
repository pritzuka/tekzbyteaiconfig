export const PRESENTATION_URL = import.meta.env.VITE_PRESENTATION_URL?.trim() ?? '';
export const SESSION_STORAGE_KEY = 'tekzbyte-ai-lab-session-v1';
export const MAX_NAME_LENGTH = 40;
export const MAX_TEXT_LENGTH = 1200;

export const ROUTES = {
  welcome: '/ai-lab', dashboard: '/ai-lab/dashboard', presentation: '/ai-lab/presentation',
  configure: '/ai-lab/configure', test: '/ai-lab/test', completion: '/ai-lab/completion',
  admin: '/ai-lab/admin', adminTemplates: '/ai-lab/admin/templates',
  adminPresentation: '/ai-lab/admin/presentation', adminUsage: '/ai-lab/admin/usage',
  adminSettings: '/ai-lab/admin/settings',
} as const;
