import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { ShopItem, initialItems } from "../data/items.ts";
import { PaymentQRModal } from "./PaymentQRModal.tsx";
import { PrintableBill } from "./PrintableBill.tsx";
import { saveSale } from "../utils/salesRecord.ts";

const CartBox = styled.div`
  background: #fff;
  box-shadow: 0 2px 8px rgba(30, 30, 30, 0.07);
  padding: 16px;
  border-radius: 12px;
  margin-top: 16px;
  @media (max-width: 500px) {
    padding: 6px 1px;
  }
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 4px 0;
  @media (max-width: 500px) {
    gap: 2px;
  }
`;

const QtyContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
const Img = styled.img`
  width: 38px;
  height: 38px;
  object-fit: contain;
  @media (max-width: 500px) {
    width: 25px;
    height: 25px;
  }
`;

// Fallback images as data URLs for when external URLs fail
const getFallbackImage = (itemName: string) => {
  const fallbacks: Record<string, string> = {
    "small size note":
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjE1IiB5PSIxNSIgd2lkdGg9IjcwIiBoZWlnaHQ9IjkwIiBmaWxsPSIjZmZmIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPgo8dGV4dCB4PSI1MCIgeT0iNDUiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk5vdGU8L3RleHQ+Cjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1zaXplPSIxMCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U21hbGw8L3RleHQ+Cjwvc3ZnPg==",
    "medium size note":
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjgwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjZmZmIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPgo8dGV4dCB4PSI1MCIgeT0iNDUiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk5vdGU8L3RleHQ+Cjx0ZXh0IHg9IjUwIiB5PSI2NSIgZm9udC1zaXplPSIxMCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TWVkaXVtPC90ZXh0Pgo8L3N2Zz4=",
    "big size note":
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjUiB5PSI1IiB3aWR0aD0iOTAiIGhlaWdodD0iOTAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI2NjYyIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjx0ZXh0IHg9IjUwIiB5PSI0NSIgZm9udC1zaXplPSIxNiIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Tm90ZTwvdGV4dD4KPHRleHQgeD0iNTAiIHk9IjY1IiBmb250LXNpemU9IjEwIiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5MYXJnZTwvdGV4dD4KPC9zdmc+",
    pencil:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjZjNmNGY2Ii8+CjxwYXRoIGQ9Ik0yMCAzMEw3MCAxMEwxMCA3MEw2MCA5MFoiIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxjaXJjbGUgY3g9IjMwIiBjeT0iMjAiIHI9IjUiIGZpbGw9IiM2NjYiLz4KPHRleHQgeD0iNTAiIHk9IjgwIiBmb250LXNpemU9IjEwIiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5QZW5jaWw8L3RleHQ+Cjwvc3ZnPg==",
    eraser:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjZjNmNGY2Ii8+CjxyZWN0IHg9IjIwIiB5PSIzMCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjZmY2YjZiIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSI1MCIgeT0iNzAiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkVyYXNlcjwvdGV4dD4KPC9zdmc+",
    sharpener:
      "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjZjNmNGY2Ii8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNDAiIHI9IjMwIiBmaWxsPSIjZmZmIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIvPgo8cGF0aCBkPSJNNDAgMjBMMzAgMzBNNjAgMzBMMjAgNDBMNDggNjBMMjAgNDBMMzAgNzAiIGZpbGw9IiMzMzMiLz4KPHRleHQgeD0iNTAiIHk9IjkwIiBmb250LXNpemU9IjEwIiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TaGFycGVuZXI8L3RleHQ+Cjwvc3ZnPg==",
  };

  return (
    fallbacks[itemName.toLowerCase()] ||
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjZjNmNGY2Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI0NSIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U3RhdGlvbmFyeTwvdGV4dD4KPHRleHQgeD0iNTAiIHk9IjY1IiBmb250LXNpemU9IjEwIiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5JdGVtPC90ZXh0Pgo8L3N2Zz4="
  );
};
const Name = styled.div`
  flex: 1 1 0%;
  font-size: 15px;
  @media (max-width: 500px) {
    font-size: 12px;
  }
`;
const QtyInput = styled.input`
  width: 38px;
  text-align: center;
  border: 1px solid #bbb;
  border-radius: 4px;
  margin: 0 4px;
  @media (max-width: 500px) {
    width: 25px;
    padding: 2px;
  }
`;

const QtyButton = styled.button`
  width: 24px;
  height: 24px;
  border: 1px solid #bbb;
  background: #f8f9fa;
  color: #333;
  border-radius: 3px;
  cursor: pointer;
  font-weight: bold;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;

  &:hover {
    background: #e9ecef;
  }

  &:active {
    background: #dee2e6;
  }

  @media (max-width: 500px) {
    width: 20px;
    height: 20px;
    font-size: 12px;
  }
`;

const QtyControls = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
`;
const Price = styled.div`
  width: 41px;
  text-align: right;
  font-size: 14px;
`;
const RemoveBtn = styled.button`
  background: none;
  color: #e24343;
  border: none;
  font-size: 1.2em;
  cursor: pointer;
  @media (max-width: 500px) {
    font-size: 1em;
  }
`;
const TotalBox = styled.div`
  text-align: right;
  font-size: 1.1em;
  font-weight: bold;
  margin-top: 10px;
`;

export interface CartItem extends ShopItem {
  qty: number;
}
// Helpers: get all items
function getShopItems(): ShopItem[] {
  const stored = localStorage.getItem("shopItems");
  let userItems: ShopItem[] = [];
  if (stored) userItems = JSON.parse(stored);
  return [...initialItems, ...userItems];
}

interface CartProps {
  cart?: Record<string, CartItem>;
  onCartUpdate?: (
    updater: (cart: Record<string, CartItem>) => Record<string, CartItem>
  ) => void;
}

export const Cart: React.FC<CartProps> = ({
  cart: externalCart,
  onCartUpdate,
}) => {
  const [items, setItems] = useState<ShopItem[]>([]);
  const [internalCart, setInternalCart] = useState<Record<string, CartItem>>(
    {}
  );
  const [showQR, setShowQR] = useState(false);
  const [pendingSale, setPendingSale] = useState(false);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [showBill, setShowBill] = useState(false);
  const [completedSale, setCompletedSale] = useState<{
    items: CartItem[];
    total: number;
    billNumber: string;
    isEstimate?: boolean;
  } | null>(null);

  // Use external cart if provided, otherwise use internal state
  const cart = externalCart !== undefined ? externalCart : internalCart;
  const setCart = (
    updater: (cart: Record<string, CartItem>) => Record<string, CartItem>
  ) => {
    if (onCartUpdate) {
      onCartUpdate(updater);
    } else {
      setInternalCart(updater);
    }
  };

  useEffect(() => {
    setItems(getShopItems());
  }, []);

  function addItem(item: ShopItem) {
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
  function removeItem(id: string) {
    setCart((cart) => {
      const copy = { ...cart };
      delete copy[id];
      return copy;
    });
  }
  function updateQty(id: string, qty: number) {
    if (qty < 1) return removeItem(id);
    setCart((cart) => ({ ...cart, [id]: { ...cart[id], qty } }));
  }

  const handleImageError = (itemId: string, itemName: string) => {
    setFailedImages((prev) => new Set([...prev, itemId]));
  };

  const getImageSrc = (item: CartItem) => {
    if (failedImages.has(item.id)) {
      return getFallbackImage(item.name);
    }
    return item.image;
  };
  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  function handlePayNow() {
    setShowQR(true);
    setPendingSale(true);
  }

  function handleQRClose() {
    setShowQR(false);
    setPendingSale(false);
  }

  function handleBillClose() {
    setShowBill(false);
    setCompletedSale(null);
  }

  function handlePrintBill() {
    if (total === 0) return;

    const cartItems = Object.values(cart);
    const billNumber = `ESTIMATE-${Date.now()}`;

    console.log(
      "Printing estimate with items:",
      cartItems.length,
      "total:",
      total
    );

    // Set up bill data for preview/print
    setCompletedSale({
      items: cartItems,
      total,
      billNumber,
      isEstimate: true,
    });

    // Show bill for printing
    setShowBill(true);
  }

  function handlePaymentSuccess() {
    if (total > 0) {
      const saleItems = Object.values(cart);
      const billNumber = `BILL-${Date.now()}`;

      // Save the sale
      saveSale({
        date: new Date().toISOString(),
        items: saleItems.map(({ id, name, qty, price }) => ({
          id,
          name,
          qty,
          price,
        })),
        total,
      });

      // Set up bill data
      setCompletedSale({
        items: saleItems,
        total,
        billNumber,
      });

      // Clear cart and show bill
      setCart(() => ({}));
      setShowBill(true);
      console.log(
        "Bill should now be visible with items:",
        saleItems.length,
        "total:",
        total
      );

      // Close QR modal
      setShowQR(false);
      setPendingSale(false);
    }
  }

  return (
    <CartBox>
      <h3 style={{ fontSize: 18, marginBottom: 7 }}>Billing / Cart</h3>
      <List>
        {Object.values(cart).length === 0 && <div>No items in cart.</div>}
        {Object.values(cart).map((item) => (
          <Row key={item.id}>
            <Img
              src={getImageSrc(item)}
              onError={() => handleImageError(item.id, item.name)}
            />
            <Name>{item.name}</Name>
            <QtyContainer>
              <QtyButton
                onClick={() => updateQty(item.id, item.qty - 1)}
                title="Decrease quantity"
              >
                −
              </QtyButton>
              <QtyInput
                type="number"
                min={1}
                value={item.qty}
                onChange={(e) => updateQty(item.id, Number(e.target.value))}
              />
              <QtyButton
                onClick={() => updateQty(item.id, item.qty + 1)}
                title="Increase quantity"
              >
                +
              </QtyButton>
            </QtyContainer>
            <Price>₹{item.price * item.qty}</Price>
            <RemoveBtn onClick={() => removeItem(item.id)} title="Remove item">
              ×
            </RemoveBtn>
          </Row>
        ))}
      </List>
      <TotalBox>Total: ₹{total}</TotalBox>
      <div style={{ textAlign: "center", marginTop: 12 }}>
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            disabled={total === 0}
            style={{
              padding: "10px 28px",
              fontSize: "1.1em",
              fontWeight: 600,
              background: "#34a853",
              color: "#fff",
              borderRadius: 6,
              border: "none",
              cursor: total ? "pointer" : "not-allowed",
              flex: "1",
              maxWidth: "200px",
              minWidth: "120px",
            }}
            onClick={handlePayNow}
          >
            Pay Now
          </button>
          <button
            disabled={total === 0}
            style={{
              padding: "10px 28px",
              fontSize: "1.1em",
              fontWeight: 600,
              background: "#2196F3",
              color: "#fff",
              borderRadius: 6,
              border: "none",
              cursor: total ? "pointer" : "not-allowed",
              flex: "1",
              maxWidth: "200px",
              minWidth: "120px",
            }}
            onClick={handlePrintBill}
            title="Print bill"
          >
            🖨️ Print
          </button>
        </div>
        {showQR && (
          <PaymentQRModal
            onClose={handleQRClose}
            onSuccess={handlePaymentSuccess}
          />
        )}
      </div>
      <hr style={{ marginTop: 18 }} />
      <div style={{ margin: "8px 0", fontSize: 13, color: "#666" }}>
        Go to the "Items" tab to add more stationery items. Quantities can be
        edited in the cart.
      </div>

      {showBill && completedSale && (
        <PrintableBill
          items={completedSale.items}
          total={completedSale.total}
          billNumber={completedSale.billNumber}
          onClose={handleBillClose}
          isEstimate={completedSale.isEstimate}
        />
      )}
    </CartBox>
  );
};
