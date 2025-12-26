import React from "react";
import { ItemList } from "../components/ItemList.tsx";
import { ShopItem } from "../data/items.ts";
import styled from "styled-components";

const Wrapper = styled.div`
  max-width: 430px;
  margin: 0 auto;
  padding: 12px;
  @media (max-width: 480px) {
    max-width: 100vw;
    padding: 5px 2px;
  }
`;

interface ItemsPageProps {
  onAddToCart: (item: ShopItem) => void;
  refreshTrigger?: boolean;
}

export const ItemsPage: React.FC<ItemsPageProps> = ({
  onAddToCart,
  refreshTrigger,
}) => {
  return (
    <Wrapper>
      <h2 style={{ fontSize: 20, marginBottom: 16 }}>Stationery Items</h2>
      <p
        style={{
          fontSize: 14,
          color: "#666",
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        Click any item to add it to your cart
      </p>
      <ItemList key={refreshTrigger ? 1 : 0} onAddToCart={onAddToCart} />
    </Wrapper>
  );
};
