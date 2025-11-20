export interface Chapter {
  id: string;
  title: string;
  type: 'chapter';
}

export interface Lab {
  id: string;
  title: string;
  type: 'lab';
}

export interface Section {
  id: string;
  title: string;
  items: (Chapter | Lab)[];
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum ViewMode {
  READING = 'READING',
  ASSESSMENT = 'ASSESSMENT',
  LAB = 'LAB',
}
