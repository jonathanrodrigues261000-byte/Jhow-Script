
export interface ScriptItem {
  title: string;
  script: string;
  estimatedTime: string;
}

export interface SEOMetadata {
  titles: string[];
  description: string;
  tags: string[];
}

export interface ScriptGenerationResponse {
  voiceName: string;
  voiceStyle: string;
  items: ScriptItem[];
  seo: SEOMetadata;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
