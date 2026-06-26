export interface Item {
  id: string | number;
  name: string;
  description: string;
  serviceType: string;
  price: number;
  estimatedDuration: string;
}

export type CreateItemPayload = Omit<Item, 'id'>;
