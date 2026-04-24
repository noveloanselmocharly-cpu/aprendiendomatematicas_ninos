export type Operation = 'sum' | 'sub' | 'mul' | 'div';

export interface UserProfile {
  name: string;
  gender: 'boy' | 'girl' | null;
  avatar: AvatarCustomization;
  stars: number;
  inventory: string[]; // Prize IDs
  stats: GameStats;
  cycleProgress?: Operation[]; // Track operations completed in the current cycle
}

export interface AvatarCustomization {
  hair: string;
  hairColor: string;
  clothes: string;
  clothesColor: string;
}

export interface Prize {
  id: string;
  name: string;
  price: number;
  image?: string;
  delivered: boolean;
}

export interface GameStats {
  totalQuestions: number;
  correctAnswers: number;
  levelReached: number;
  failures?: OperationFailure[];
}

export interface OperationFailure {
  id: string;
  operation: Operation;
  num1: number;
  num2: number;
  userAnswer: string;
  correctAnswer: number;
  timestamp: number;
}
