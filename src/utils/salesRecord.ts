export interface SaleRecord {
  id: string;
  date: string; // ISO
  items: { id: string; name: string; qty: number; price: number }[];
  total: number;
}
export function saveSale(record: Omit<SaleRecord, "id">) {
  const prev = localStorage.getItem("salesRecords");
  const arr: SaleRecord[] = prev ? JSON.parse(prev) : [];
  const id =
    Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
  arr.push({ ...record, id });
  localStorage.setItem("salesRecords", JSON.stringify(arr));
}
export function loadSales(): SaleRecord[] {
  const rec = localStorage.getItem("salesRecords");
  return rec ? JSON.parse(rec) : [];
}
