export interface Game {
  id: string;
  title: string;
  description: string;
  category: GameCategory;
  image: string;
  rating: number;
  players: string;
  releaseYear: number;
  featured?: boolean;
  tags: string[];
}

export type GameCategory = 
  | "action"
  | "adventure"
  | "strategy"
  | "puzzle"
  | "racing"
  | "sports"
  | "rpg"
  | "simulation";
