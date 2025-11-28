export interface Message {
  role: 'user' | 'model' | 'system';
  text: string;
  id: string;
  isError?: boolean;
}

export enum ConnectionState {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  apiKey: string | null;
}