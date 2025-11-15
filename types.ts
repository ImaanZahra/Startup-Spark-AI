export interface StartupIdea {
  name: string;
  problem: string;
  solution: string;
  monetization: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
