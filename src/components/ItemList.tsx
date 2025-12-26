import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { ShopItem, initialItems } from "../data/items.ts";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 14px;
  @media (max-width: 700px) {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 9px;
  }
`;
const ItemCard = styled.div<{ clickable?: boolean }>`
  background: #fff;
  box-shadow: 0 2px 8px rgba(30, 30, 30, 0.07);
  padding: 16px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.2s ease;
  cursor: ${({ clickable }) => (clickable ? "pointer" : "default")};
  &:hover {
    ${({ clickable }) =>
      clickable &&
      `
      box-shadow: 0 4px 16px rgba(30, 30, 30, 0.15);
      transform: translateY(-2px);
    `}
  }
  @media (max-width: 500px) {
    padding: 7px;
    min-width: 96px;
  }
`;
const Image = styled.img`
  width: 54px;
  height: 54px;
  object-fit: contain;
  margin-bottom: 10px;
  @media (max-width: 500px) {
    width: 40px;
    height: 40px;
  }
`;

// Fallback images as data URLs for when external URLs fail
const getFallbackImage = (itemName: string) => {
  const fallbacks: Record<string, string> = {
    "small size note":
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjIyLjUiIHk9IjIyLjUiIHdpZHRoPSIxMDUiIGhlaWdodD0iMTA1IiBmaWxsPSIjZmZmIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPgo8dGV4dCB4PSI3NSIgeT0iNjUiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk5vdGU8L3RleHQ+Cjx0ZXh0IHg9Ijc1IiB5PSI4NSIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U21hbGw8L3RleHQ+Cjwvc3ZnPg==",
    "medium size note":
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjE1IiB5PSIxNSIgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxNDAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI2NjYyIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjx0ZXh0IHg9Ijc1IiB5PSI2NSIgZm9udC1zaXplPSIxNiIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Tm90ZTwvdGV4dD4KPHRleHQgeD0iNzUiIHk9Ijg1IiBmb250LXNpemU9IjEyIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5NZWRpdW08L3RleHQ+Cjwvc3ZnPg==",
    "big size note":
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjcuNSIgeT0iNy41IiB3aWR0aD0iMTM1IiBoZWlnaHQ9IjEzNSIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjY2NjIiBzdHJva2Utd2lkdGg9IjEiLz4KPHRleHQgeD0iNzUiIHk9IjY1IiBmb250LXNpemU9IjE4IiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Ob3RlPC90ZXh0Pgo8dGV4dCB4PSI3NSIgeT0iODUiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkJpZzwvdGV4dD4KPC9zdmc+",
    pencil:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZjNmNGY2Ii8+CjxwYXRoIGQ9Ik0zMCA0NUwxMDUgMTVMMzAgMTM1TExMCAxMzVaIiBmaWxsPSIjZmZmIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMyIvPgo8Y2lyY2xlIGN4PSI0NSIgY3k9IjMwIiByPSI3IiBmaWxsPSIjNjY2Ii8+Cjx0ZXh0IHg9Ijc1IiB5PSIxMjAiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlBlbmNpbDwvdGV4dD4KPC9zdmc+",
    eraser:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjMwIiB5PSI0NSIgd2lkdGg9IjkwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjZmY2YjZiIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSI3NSIgeT0iMTEwIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5FcmFzZXI8L3RleHQ+Cjwvc3ZnPg==",
    sharpener:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZjNmNGY2Ii8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNjAiIHI9IjQ1IiBmaWxsPSIjZmZmIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMyIvPgo8cGF0aCBkPSJNNjAgMzBMMzAgNDVMMTAwIDQ1TExAIDMwTDYwIDMwIiBmaWxsPSIjMzMzIi8+Cjx0ZXh0IHg9Ijc1IiB5PSIxMzAiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkNoYXJwZW5lcjwvdGV4dD4KPC9zdmc+=",
  };

  return (
    fallbacks[itemName.toLowerCase()] ||
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZjNmNGY2Ii8+Cjx0ZXh0IHg9Ijc1IiB5PSI2NSIgZm9udC1zaXplPSIxNiIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U3RhdGlvbmFyeTwvdGV4dD4KPHRleHQgeD0iNzUiIHk9Ijg1IiBmb250LXNpemU9IjEyIiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5JdGVtPC90ZXh0Pgo8L3N2Zz4="
  );
};
const Name = styled.div`
  font-weight: 600;
  margin-bottom: 4px;
  font-size: 15px;
  text-align: center;
  @media (max-width: 700px) {
    font-size: 13px;
  }
`;
const Price = styled.div`
  font-size: 14px;
  color: #045;
`;

interface ItemListProps {
  onAddToCart?: (item: ShopItem) => void;
}

export const ItemList: React.FC<ItemListProps> = ({ onAddToCart }) => {
  const [items, setItems] = useState<ShopItem[]>([]);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Combine initial and stored items
    const stored = localStorage.getItem("shopItems");
    let all = initialItems;
    if (stored) {
      const userItems: ShopItem[] = JSON.parse(stored);
      all = [...initialItems, ...userItems];
    }
    setItems(all);
  }, []);

  const handleItemClick = (item: ShopItem) => {
    if (onAddToCart) {
      onAddToCart(item);
    }
  };

  const handleImageError = (itemId: string, itemName: string) => {
    setFailedImages((prev) => new Set([...prev, itemId]));
  };

  const getImageSrc = (item: ShopItem) => {
    if (failedImages.has(item.id)) {
      return getFallbackImage(item.name);
    }
    return item.image;
  };

  return (
    <Grid>
      {items.map((item) => (
        <ItemCard
          key={item.id}
          clickable={!!onAddToCart}
          onClick={() => handleItemClick(item)}
        >
          <Image
            src={getImageSrc(item)}
            alt={item.name}
            onError={() => handleImageError(item.id, item.name)}
          />
          <Name>{item.name}</Name>
          <Price>₹{item.price}</Price>
        </ItemCard>
      ))}
    </Grid>
  );
};
