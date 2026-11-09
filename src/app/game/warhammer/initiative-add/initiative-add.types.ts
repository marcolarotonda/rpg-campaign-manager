/** NPCs: `quantity` of them, numbered by the backend when more than one. */
export type AddInitiativeItemBody = {
  name: string;
  initiative: number;
  agility: number;
  quantity?: number;
};
