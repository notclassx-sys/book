
export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  cover?: string;
}

export interface AIInsight {
  summary: string;
  keyThemes: string[];
  context: string;
}
