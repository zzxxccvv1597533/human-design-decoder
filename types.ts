export enum AppStep {
  LANDING = 'LANDING',
  UPLOAD = 'UPLOAD',
  QUIZ = 'QUIZ',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
}

export interface QuizData {
  improvementArea: string;
  stuckPoint: string;
  specificQuestion: string;
  tone: string;
  decisionConfusion: string;
  lifeCycle: string;
  focusTheme: string;
  desiredOutcome: string;
  depth: string;
  remarks: string;
}

export const DEFAULT_QUIZ_DATA: QuizData = {
  improvementArea: '',
  stuckPoint: '',
  specificQuestion: '',
  tone: '溫柔共情 (Empathetic & Gentle)',
  decisionConfusion: '',
  lifeCycle: '',
  focusTheme: '',
  desiredOutcome: '',
  depth: '深度解析 (Deep & Detailed)',
  remarks: '',
};

export const TONE_OPTIONS = [
  '溫柔共情 (Empathetic & Gentle)',
  '務實行動 (Pragmatic & Action-Oriented)',
  '直接犀利 (Direct & Sharp)',
  '教練啟發 (Coaching & Inspiring)',
];

export const DEPTH_OPTIONS = [
  '標準概覽 (Standard Overview)',
  '深度解析 (Deep & Detailed)',
  '靈性探索 (Spiritual & Esoteric)',
];

export interface FileData {
  file: File;
  previewUrl: string;
  base64: string;
  mimeType: string;
}