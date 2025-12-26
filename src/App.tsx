import React, { useState } from "react";
import { ItemsPage } from "./pages/ItemsPage.tsx";
import { CartPage } from "./pages/CartPage.tsx";
import { AddItemPage } from "./pages/AddItemPage.tsx";
import { Reports } from "./pages/Reports.tsx";
import { CartItem } from "./components/Cart.tsx";
import { ShopItem } from "./data/items.ts";
import styled from "styled-components";

const SuccessToast = styled.div`
  position: fixed;
  top: 20px;
  right: 20px;
  background: #d4edda;
  color: #155724;
  padding: 12px 20px;
  border-radius: 8px;
  border: 1px solid #c3e6cb;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  animation: slideIn 0.3s ease-out;
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  @media (max-width: 600px) {
    top: 10px;
    right: 10px;
    left: 10px;
    text-align: center;
  }
`;

const NavBar = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  background: #2469e0;
  padding: 13px 0 9px 0;
  flex-wrap: wrap;
`;
const NavButton = styled.button<{ selected: boolean }>`
  background: ${({ selected }) => (selected ? "#fff" : "#e9f3ff")};
  color: ${({ selected }) => (selected ? "#2469e0" : "#113355")};
  font-weight: 600;
  border: none;
  border-radius: 4px;
  padding: 6px 16px;
  margin: 0 2px;
  font-size: 14px;
  cursor: pointer;
  @media (max-width: 600px) {
    padding: 4px 12px;
    font-size: 13px;
  }
`;

const Body = styled.div`
  min-height: 75vh;
  background: #f7faff;
  padding-bottom: 40px;
`;

function App() {
  const [page, setPage] = useState<"items" | "cart" | "add-item" | "reports">(
    "items"
  );
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [itemsRefresh, setItemsRefresh] = useState(false);

  function addItemToCart(item: ShopItem) {
    setCart((cart) => {
      const existing = cart[item.id];
      const newQty = existing ? existing.qty + 1 : 1;
      return {
        ...cart,
        [item.id]: {
          ...item,
          qty: newQty,
        },
      };
    });

    // Show success message
    const existing = cart[item.id];
    const newQty = existing ? existing.qty + 1 : 1;
    setSuccessMessage(
      `${item.name} ${
        newQty > 1 ? `quantity updated to ${newQty}` : "added to cart"
      }!`
    );

    // Hide message after 3 seconds
    setTimeout(() => setSuccessMessage(""), 3000);
  }

  function updateCart(
    updater: (cart: Record<string, CartItem>) => Record<string, CartItem>
  ) {
    setCart(updater);
  }

  function handleItemsChanged() {
    setItemsRefresh((prev) => !prev);
  }

  const cartItemCount = Object.values(cart).reduce(
    (total, item) => total + item.qty,
    0
  );

  return (
    <div>
      {successMessage && <SuccessToast>{successMessage}</SuccessToast>}
      <NavBar>
        <NavButton selected={page === "items"} onClick={() => setPage("items")}>
          Products
        </NavButton>
        <NavButton selected={page === "cart"} onClick={() => setPage("cart")}>
          Cart {cartItemCount > 0 && `(${cartItemCount})`}
        </NavButton>
        <NavButton
          selected={page === "reports"}
          onClick={() => setPage("reports")}
        >
          Reports
        </NavButton>
        <NavButton
          selected={page === "add-item"}
          onClick={() => setPage("add-item")}
        >
          Manage Items
        </NavButton>
      </NavBar>
      <Body>
        {page === "items" && (
          <ItemsPage
            onAddToCart={addItemToCart}
            refreshTrigger={itemsRefresh}
          />
        )}
        {page === "cart" && <CartPage cart={cart} onCartUpdate={updateCart} />}
        {page === "add-item" && (
          <AddItemPage onItemsChanged={handleItemsChanged} />
        )}
        {page === "reports" && <Reports />}
      </Body>
    </div>
  );
}

export default App;
