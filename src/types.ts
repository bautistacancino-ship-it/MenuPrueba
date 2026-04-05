export interface Dish {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  imageUrl: string;
  isSoldOut: boolean;
  isRecommended: boolean;
  isBestSeller?: boolean;
}

export type Category = string;
