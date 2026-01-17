
export type QuestionType = 
  | 'FILL_BLANK' 
  | 'MULTIPLE_CHOICE' 
  | 'REARRANGE' 
  | 'TRANSLATE' 
  | 'MATCHING' 
  | 'CORRECTION'
  | 'SEQUENCING'
  | 'IMAGE_CHOICE';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  answer: string | string[];
  image?: string;
  translation?: string;
  hint?: string;
  words?: string[]; // for rearrange
  choices?: { left: string; right: string; id: string }[]; // for matching
}

export interface Section {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface UserProgress {
  score: number;
  completedSections: string[];
  streak: number;
}
