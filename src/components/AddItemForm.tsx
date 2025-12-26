import React, { useRef, useState } from "react";
import styled from "styled-components";
import { ShopItem } from "../data/items.ts";

const Form = styled.form`
  background: #ffffffe6;
  border-radius: 8px;
  padding: 20px 12px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.11);
  max-width: 330px;
  margin: 12px auto;
`;
const Input = styled.input`
  width: 100%;
  padding: 8px;
  margin-bottom: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
`;
const Button = styled.button`
  padding: 8px 14px;
  background: #2469e0;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
`;

const Label = styled.label`
  font-size: 15px;
  margin-bottom: 3px;
  display: block;
`;

export const AddItemForm: React.FC<{ onItemAdded: () => void }> = ({
  onItemAdded,
}) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imgSrc, setImgSrc] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  function handleImgUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImgSrc(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !price || !imgSrc) return;
    const newItem: ShopItem = {
      id:
        name.toLowerCase().replace(/\s/g, "-") +
        "-" +
        Math.random().toString(36).substring(2, 7),
      name,
      price: Number(price),
      image: imgSrc,
    };
    const stored = localStorage.getItem("shopItems");
    const items = stored ? JSON.parse(stored) : [];
    localStorage.setItem("shopItems", JSON.stringify([...items, newItem]));
    setName("");
    setPrice("");
    setImgSrc("");
    if (fileInput.current) fileInput.current.value = "";
    onItemAdded();
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Label>Item Name</Label>
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Color Pen"
      />

      <Label>Price (in Rs)</Label>
      <Input
        type="number"
        value={price}
        min={1}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="e.g. 20"
      />

      <Label>Image</Label>
      <Input
        type="file"
        accept="image/*"
        ref={fileInput}
        onChange={handleImgUpload}
      />
      {imgSrc && (
        <img
          alt="preview"
          src={imgSrc}
          style={{ width: 54, marginBottom: 10 }}
        />
      )}
      <Button type="submit">Add Item</Button>
    </Form>
  );
};
