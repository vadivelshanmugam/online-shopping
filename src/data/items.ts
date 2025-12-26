export interface ShopItem {
  id: string;
  name: string;
  price: number;
  image: string; // base64 or url
}

export const initialItems: ShopItem[] = [
  {
    id: "small-note",
    name: "Small size note",
    price: 15,
    image:
      "https://images.unsplash.com/photo-1589652717525-418c04de9b16?w=150&h=150&fit=crop&auto=format",
  },
  {
    id: "medium-note",
    name: "Medium size note",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&auto=format",
  },
  {
    id: "big-note",
    name: "Big size note",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&h=150&fit=crop&auto=format",
  },
  {
    id: "pencil",
    name: "Pencil",
    price: 5,
    image:
      "https://images.unsplash.com/photo-1586971201699-3407e6c8b9e7?w=150&h=150&fit=crop&auto=format",
  },
  {
    id: "eraser",
    name: "Eraser",
    price: 5,
    image:
      "https://images.unsplash.com/photo-1590402494756-6d76b9e0b2a5?w=150&h=150&fit=crop&auto=format",
  },
  {
    id: "sharpener",
    name: "Sharpener",
    price: 5,
    image:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=150&h=150&fit=crop&auto=format",
  },
];
