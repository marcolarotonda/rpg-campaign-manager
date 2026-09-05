export type InitiativeItem = {
  id: number;
  combatant: string;
  value: number;
  order: number;
};

export type InitiativeItemUpdate = {
  name?: string;
  value?: number;
};
