/**
 * FishBabel Type Definitions
 */

export type AppState = 'idle' | 'recording' | 'processing' | 'speaking' | 'error';

export type Language = 'en' | 'sv';

export interface TranslationDirection {
  source: Language;
  target: Language;
}

export class AudioError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AudioError';
  }
}
