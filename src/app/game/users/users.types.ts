export type User = {
  id: number;
  userId: string;
  roles: string[];
};

/** Role chosen by the user on first access to the game. */
export type GameRole = 'player' | 'master';
