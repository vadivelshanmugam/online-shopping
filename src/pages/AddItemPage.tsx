import React, { useState, useEffect } from "react";
import { AddItemForm } from "../components/AddItemForm.tsx";
import { ShopItem, initialItems } from "../data/items.ts";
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

const ItemsManager = styled.div`
  margin-top: 30px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
`;

const ItemsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
  margin-top: 15px;
`;

const ItemCard = styled.div`
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`;

const ItemImage = styled.img`
  width: 40px;
  height: 40px;
  object-fit: contain;
  margin-bottom: 8px;
`;

const ItemName = styled.div`
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  margin-bottom: 4px;
`;

const ItemPrice = styled.div`
  font-size: 11px;
  color: #666;
`;

const DeleteBtn = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #c82333;
  }
`;

const ItemType = styled.div`
  font-size: 10px;
  color: #999;
  margin-top: 4px;
  font-style: italic;
`;

interface ExistingItemsManagerProps {
  onItemsChanged: () => void;
}

const ExistingItemsManager: React.FC<ExistingItemsManagerProps> = ({
  onItemsChanged,
}) => {
  const [items, setItems] = useState<ShopItem[]>([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = () => {
    const stored = localStorage.getItem("shopItems");
    let userItems: ShopItem[] = [];
    if (stored) {
      userItems = JSON.parse(stored);
    }
    // Combine initial items (read-only) and user items (deletable)
    setItems([...initialItems, ...userItems]);
  };

  const deleteItem = (itemId: string) => {
    // Check if it's a user-added item (not in initialItems)
    const isInitialItem = initialItems.some((item) => item.id === itemId);

    if (isInitialItem) {
      alert(
        "Cannot delete default items. Only user-added items can be removed."
      );
      return;
    }

    // Remove from localStorage
    const stored = localStorage.getItem("shopItems");
    if (stored) {
      const userItems: ShopItem[] = JSON.parse(stored);
      const updatedItems = userItems.filter((item) => item.id !== itemId);
      localStorage.setItem("shopItems", JSON.stringify(updatedItems));
    }

    // Refresh the items list
    loadItems();
    onItemsChanged();
  };

  const isUserItem = (itemId: string) => {
    return !initialItems.some((item) => item.id === itemId);
  };

  return (
    <ItemsManager>
      <h3 style={{ fontSize: 18, marginBottom: 10 }}>Manage Existing Items</h3>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 15 }}>
        Remove items from your catalog. Default items cannot be deleted.
      </p>
      <ItemsGrid>
        {items.map((item) => (
          <ItemCard key={item.id}>
            {isUserItem(item.id) && (
              <DeleteBtn
                onClick={() => deleteItem(item.id)}
                title="Delete item"
              >
                ×
              </DeleteBtn>
            )}
            <ItemImage src={item.image} alt={item.name} />
            <ItemName>{item.name}</ItemName>
            <ItemPrice>₹{item.price}</ItemPrice>
            <ItemType>
              {isUserItem(item.id) ? "User Added" : "Default"}
            </ItemType>
          </ItemCard>
        ))}
      </ItemsGrid>
    </ItemsManager>
  );
};

interface AddItemPageProps {
  onItemsChanged?: () => void;
}

export const AddItemPage: React.FC<AddItemPageProps> = ({ onItemsChanged }) => {
  const [refresh, setRefresh] = useState(false);

  function handleItemAdded() {
    setRefresh((r) => !r);
  }

  function handleItemsChanged() {
    setRefresh((r) => !r);
  }

  return (
    <Wrapper>
      <h2 style={{ fontSize: 20, marginBottom: 16 }}>Add New Item</h2>
      <p style={{ fontSize: 14, color: "#666", marginBottom: 20 }}>
        Add new stationery items to your catalog. These items will appear in the
        Items tab.
      </p>
      <AddItemForm onItemAdded={handleItemAdded} />
      <ExistingItemsManager onItemsChanged={onItemsChanged || (() => {})} />
    </Wrapper>
  );
};
