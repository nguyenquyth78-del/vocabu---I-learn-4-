export interface VocabularyItem {
  id: number;
  unit: number;
  word: string;
  ipa: string;
  meaning_vi: string;
  example: string;
  audio_url?: string;
  image_url?: string;
}

export interface Unit {
  id: number;
  title: string;
  description: string;
}
