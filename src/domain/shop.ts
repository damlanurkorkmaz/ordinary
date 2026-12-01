import { shop } from '@/illustrations/generated';

export type ShopCategory = 'furniture' | 'plant' | 'light' | 'pet';

export interface ShopItem {
  id: string;
  nameKey: string;
  category: ShopCategory;
  roomKey: string;
  price: number;
  premium?: boolean;
  art: string;
}

export const shopItems: ShopItem[] = [
  { id: 'armchair', nameKey: 'shop.items.armchair', category: 'furniture', roomKey: 'rooms.living', price: 150, art: shop.armchair },
  { id: 'plant', nameKey: 'shop.items.plant', category: 'plant', roomKey: 'rooms.living', price: 80, art: shop.plant },
  { id: 'lamp', nameKey: 'shop.items.lamp', category: 'light', roomKey: 'rooms.living', price: 120, art: shop.lamp },
  { id: 'rug', nameKey: 'shop.items.rug', category: 'furniture', roomKey: 'rooms.bedroom', price: 200, art: shop.rug },
  { id: 'shelf', nameKey: 'shop.items.shelf', category: 'furniture', roomKey: 'rooms.living', price: 260, premium: true, art: shop.shelf },
  { id: 'catbed', nameKey: 'shop.items.catbed', category: 'pet', roomKey: 'rooms.living', price: 90, art: shop.catbed },
];

export type PurchaseResult = 'ok' | 'owned' | 'premium' | 'insufficient';

export function canBuy(item: ShopItem, points: number, owned: string[], premium: boolean): PurchaseResult {
  if (owned.includes(item.id)) return 'owned';
  if (item.premium && !premium) return 'premium';
  if (points < item.price) return 'insufficient';
  return 'ok';
}
