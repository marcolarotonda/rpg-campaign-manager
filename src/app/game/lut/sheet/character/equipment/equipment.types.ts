export type Item = {
  id: number;
  name: string;
  characterId: number;
  description: string | null;
  quantity: number;
  value: number | null;
};

export type NewItem = {
  name: string;
  description: string | null;
  quantity: number;
  value: number | null;
};

export type CreateItemBody = {
  name: string;
  characterId: number;
  description?: string;
  quantity?: number;
  value?: number;
};

export type InsertedItem = {
  itemId: number;
};

export type UpdateItemBody = Partial<{
  name: string;
  description: string;
  quantity: number;
  value: number;
}>;

export type SortDirection = 'asc' | 'desc';
export type SortState = SortDirection | null;
