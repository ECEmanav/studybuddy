
export interface Message {
  role: 'user' | 'assistant';
  content: string;
  officialInfo?: string;
  communityHack?: string;
  sources?: { uri: string; title: string }[];
  timestamp: number;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}
