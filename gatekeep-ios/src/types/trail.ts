export type Difficulty = 'easy' | 'moderate' | 'hard';

export interface TrailPath {
  type: 'LineString';
  coordinates: [number, number][];
}

export interface Trail {
  _id: string;
  name: string;
  difficulty: Difficulty;
  location: string;
  description: string;
  tag: string;
  images: string[];
  trailPath: TrailPath;
}
