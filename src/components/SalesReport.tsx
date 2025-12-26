import React, { useState } from "react";
import styled from "styled-components";
import { loadSales, SaleRecord } from "../utils/salesRecord.ts";

const Container = styled.div`
  background: #fff;
  max-width: 600px;
  margin: 24px auto 8px auto;
  border-radius: 12px;
  padding: 20px 7px 16px 7px;
  box-shadow: 0 2px 8px rgba(66, 66, 66, 0.07);
  @media (max-width: 600px) {
    padding: 6px 1px 10px 1px;
    margin: 13px auto 7px auto;
  }
`;
const TabList = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 18px;
  gap: 10px;
`;
const TabButton = styled.button<{ selected: boolean }>`
  padding: 8px 18px;
  background: ${({ selected }) => (selected ? "#2469e0" : "#f0f3fc")};
  color: ${({ selected }) => (selected ? "#fff" : "#234")};
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
`;

const DateInput = styled.input`
  padding: 6px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  margin-left: 10px;
  @media (max-width: 500px) {
    margin-left: 5px;
    padding: 4px 8px;
    font-size: 12px;
  }
`;
const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  background: #fff;
  word-break: break-word;
`;
const TH = styled.th`
  background: #f7faff;
  padding: 7px 6px;
  font-weight: bold;
  border-bottom: 1px solid #e0ecf9;
  @media (max-width: 500px) {
    font-size: 12px;
  }
`;
const TD = styled.td`
  padding: 7px 6px;
  border-bottom: 1px solid #f4f4f4;
  text-align: center;
  @media (max-width: 500px) {
    font-size: 12px;
    padding: 5px 1px;
  }
`;
const ExportBtn = styled.button`
  padding: 8px 18px;
  border: none;
  background: #34a853;
  color: #fff;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  @media (max-width: 500px) {
    padding: 6px 12px;
    font-size: 12px;
  }
`;

const WhatsAppBtn = styled.button`
  padding: 8px 18px;
  border: none;
  background: #25d366;
  color: #fff;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  margin-left: 8px;
  @media (max-width: 500px) {
    padding: 6px 12px;
    font-size: 12px;
    margin-left: 4px;
  }
`;

function startOfDay(date: Date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    0,
    0,
    0,
    0
  );
}
function startOfWeek(date: Date) {
  const d = new Date(date);
  d.setDate(date.getDate() - date.getDay());
  return startOfDay(d);
}
function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1, 0, 0, 0, 0);
}

export const SalesReport: React.FC = () => {
  const [tab, setTab] = useState<"daily" | "weekly" | "monthly" | "custom">(
    "daily"
  );
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0]; // Format as YYYY-MM-DD for input
  });

  const allSales = loadSales();
  const today = startOfDay(new Date());
  let report: SaleRecord[] = [];

  if (tab === "daily") {
    report = allSales.filter(
      (s) => startOfDay(new Date(s.date)).getTime() === today.getTime()
    );
  } else if (tab === "weekly") {
    const weekStart = startOfWeek(new Date());
    report = allSales.filter(
      (s) => startOfDay(new Date(s.date)).getTime() >= weekStart.getTime()
    );
  } else if (tab === "monthly") {
    const mStart = startOfMonth(new Date());
    report = allSales.filter(
      (s) => startOfDay(new Date(s.date)).getTime() >= mStart.getTime()
    );
  } else if (tab === "custom") {
    const selectedDateTime = startOfDay(new Date(selectedDate)).getTime();
    report = allSales.filter(
      (s) => startOfDay(new Date(s.date)).getTime() === selectedDateTime
    );
  }
  const total = report.reduce((sum, s) => sum + s.total, 0);
  function exportCSV() {
    const rows = [
      ["Date", "Day", "Items", "Total", "Status"],
      ...report.map((r) => {
        const saleDate = new Date(r.date);
        const dayOfWeek = saleDate.toLocaleDateString("en-US", {
          weekday: "long",
        });
        const isWednesday = dayOfWeek === "Wednesday";

        // Add special highlighting markers for Wednesday sales
        const highlightedDate = isWednesday ? `⭐ ${r.date} ⭐` : r.date;
        const highlightedDay = isWednesday ? `🎯 ${dayOfWeek} 🎯` : dayOfWeek;
        const highlightedItems = isWednesday
          ? `🔥 ${r.items.map((i) => `${i.name} x${i.qty}`).join("; ")} 🔥`
          : r.items.map((i) => `${i.name} x${i.qty}`).join("; ");
        const highlightedTotal = isWednesday ? `💰 ${r.total} 💰` : r.total;
        const status = isWednesday
          ? "⭐⭐⭐ WEDNESDAY SPECIAL SALE ⭐⭐⭐"
          : "Regular Sale";

        return [
          highlightedDate,
          highlightedDay,
          highlightedItems,
          highlightedTotal,
          status,
        ];
      }),
    ];

    // Add summary for Wednesday sales
    const wednesdaySales = report.filter((r) => {
      const saleDate = new Date(r.date);
      const dayOfWeek = saleDate.toLocaleDateString("en-US", {
        weekday: "long",
      });
      return dayOfWeek === "Wednesday";
    });

    if (wednesdaySales.length > 0) {
      rows.push([]);
      rows.push(["WEDNESDAY SALES SUMMARY", "", "", "", ""]);
      rows.push([
        "Total Wednesday Sales",
        "",
        "",
        wednesdaySales.reduce((sum, s) => sum + s.total, 0),
        "",
      ]);
      rows.push([
        "Number of Wednesday Sales",
        "",
        "",
        wednesdaySales.length,
        "",
      ]);
    }

    const csv = rows
      .map((row) => row.map((val) => `"${val}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = tab + "-sales-report.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function sendWhatsAppReport() {
    // Only send daily reports to WhatsApp
    if (tab !== "daily") {
      alert("WhatsApp reports are only available for daily sales.");
      return;
    }

    const date = new Date().toLocaleDateString();
    const reportTitle = "Today's Daily Sales Report";

    let message = `📊 *${reportTitle}*\n`;
    message += `📅 Date: ${date}\n\n`;

    if (report.length === 0) {
      message += `❌ No sales recorded for this period.\n`;
    } else {
      message += `💰 *Total Sales: ₹${total}*\n\n`;
      message += `📋 *Sales Details:*\n`;

      report.forEach((sale, index) => {
        const saleTime = new Date(sale.date).toLocaleTimeString();
        message += `\n${index + 1}. *${saleTime}*\n`;
        message += `   Items: ${sale.items
          .map((item) => `${item.name} x${item.qty}`)
          .join(", ")}\n`;
        message += `   Total: ₹${sale.total}\n`;
      });

      // Add Wednesday special note if applicable
      const hasWednesdaySales = report.some((sale) => {
        const saleDate = new Date(sale.date);
        return (
          saleDate.toLocaleDateString("en-US", { weekday: "long" }) ===
          "Wednesday"
        );
      });

      if (hasWednesdaySales) {
        message += `\n⭐ *Wednesday Special Sales* included!\n`;
      }
    }

    message += `\n🏪 JJ Stationery Store\n`;
    message += `📍 Shop no.5, Bharathi Nagar, Chinniampalayam, Erode - 638 104\n`;
    message += `📞 +91 9900178626\n`;

    // Encode the message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);

    // WhatsApp share URL with specific number
    const whatsappUrl = `https://wa.me/919900178626?text=${encodedMessage}`;

    // Open WhatsApp with the message
    window.open(whatsappUrl, "_blank");
  }

  return (
    <Container>
      <h2 style={{ fontSize: 18 }}>Sales Report</h2>
      <TabList>
        <TabButton selected={tab === "daily"} onClick={() => setTab("daily")}>
          Today
        </TabButton>
        <TabButton selected={tab === "weekly"} onClick={() => setTab("weekly")}>
          This Week
        </TabButton>
        <TabButton
          selected={tab === "monthly"}
          onClick={() => setTab("monthly")}
        >
          This Month
        </TabButton>
        <TabButton selected={tab === "custom"} onClick={() => setTab("custom")}>
          Custom Date
        </TabButton>
        {tab === "custom" && (
          <DateInput
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            max={new Date().toISOString().split("T")[0]}
          />
        )}
        <ExportBtn onClick={exportCSV}>Export CSV</ExportBtn>
        {tab === "daily" && (
          <WhatsAppBtn onClick={sendWhatsAppReport}>📱 WhatsApp</WhatsAppBtn>
        )}
      </TabList>
      <Table>
        <thead>
          <tr>
            <TH>Date</TH>
            <TH>Items</TH>
            <TH>Total (₹)</TH>
          </tr>
        </thead>
        <tbody>
          {report.length === 0 && (
            <tr>
              <TD colSpan={3}>No sales.</TD>
            </tr>
          )}
          {report.map((rec) => (
            <tr key={rec.id}>
              <TD>{new Date(rec.date).toLocaleString()}</TD>
              <TD style={{ textAlign: "left" }}>
                {rec.items.map((i) => `${i.name} x${i.qty}`).join(", ")}
              </TD>
              <TD>{rec.total}</TD>
            </tr>
          ))}
          <tr>
            <TD>
              <b>Total</b>
            </TD>
            <TD></TD>
            <TD>
              <b>{total}</b>
            </TD>
          </tr>
        </tbody>
      </Table>
    </Container>
  );
};
