import React from "react";
import { Cart, CartItem } from "../components/Cart.tsx";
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

interface CartPageProps {
  cart: Record<string, CartItem>;
  onCartUpdate: (updater: (cart: Record<string, CartItem>) => Record<string, CartItem>) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ cart, onCartUpdate }) => {
  return (
    <Wrapper>
      <h2 style={{ fontSize: 20, marginBottom: 16 }}>Shopping Cart</h2>
      {Object.keys(cart).length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "40px 20px",
          color: "#666",
          fontSize: "16px"
        }}>
          Your cart is empty.
          <br />
          <span style={{ fontSize: "14px" }}>Go to Items tab to add stationery items.</span>
        </div>
      ) : (
        <Cart cart={cart} onCartUpdate={onCartUpdate} />
      )}
    </Wrapper>
  );
};
