export interface Pokemon {
  name: string;
  level: number;
}

export interface GymLeader {
  name: string;
  type: string;
  location: string;
  badge: string;
  monologue: string; // <-- Add this line if it's missing!
  themeColor: string;
  pokemonTeam: Pokemon[];
}