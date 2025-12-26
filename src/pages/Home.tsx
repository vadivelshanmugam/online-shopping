import React, { useState } from "react";
import { ItemList } from "../components/ItemList.tsx";
import { AddItemForm } from "../components/AddItemForm.tsx";
import { Cart, CartItem } from "../components/Cart.tsx";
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

export const Home: React.FC = () => {
  const [refresh, setRefresh] = useState(false);
  const [cart, setCart] = useState<Record<string, CartItem>>({});

  function handleItemAdded() {
    setRefresh((r) => !r);
  }

  function addItemToCart(item: ShopItem) {
    setCart((cart) => {
      const existing = cart[item.id];
      return {
        ...cart,
        [item.id]: {
          ...item,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
  }

  function updateCart(
    updater: (cart: Record<string, CartItem>) => Record<string, CartItem>
  ) {
    setCart(updater);
  }

  return (
    <Wrapper>
      <h2 style={{ fontSize: 20, marginBottom: 8 }}>Stationary Items</h2>
      <AddItemForm onItemAdded={handleItemAdded} />
      <ItemList key={refresh ? 1 : 0} onAddToCart={addItemToCart} />
      <Cart cart={cart} onCartUpdate={updateCart} />
    </Wrapper>
  );
};
