import React from "react";
import styled from "styled-components";
import { CartItem } from "./Cart.tsx";

interface PrintableBillProps {
  items: CartItem[];
  total: number;
  billNumber?: string;
  onClose: () => void;
  isEstimate?: boolean;
}

const BillContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: white;
  z-index: 1000;
  padding: 20px;
  overflow-y: auto;
  box-sizing: border-box;

  @media print {
    position: static;
    width: auto;
    height: auto;
    padding: 10mm;
    font-size: 12px;
    box-sizing: border-box;
  }
`;

const BillHeader = styled.div`
  text-align: center;
  border-bottom: 2px solid #333;
  padding-bottom: 20px;
  margin-bottom: 20px;

  @media print {
    border-bottom: 1px solid #000;
  }
`;

const StoreName = styled.h1`
  font-size: 28px;
  margin: 0;
  color: #333;

  @media print {
    font-size: 24px;
    color: #000;
  }
`;

const StoreDetails = styled.div`
  font-size: 14px;
  color: #666;
  margin-top: 5px;

  @media print {
    font-size: 12px;
    color: #000;
  }
`;

const BillInfo = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  font-size: 14px;

  @media print {
    font-size: 12px;
  }
`;

const BillTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;

  @media print {
    font-size: 12px;
  }
`;

const TableHeader = styled.th`
  border: 1px solid #ddd;
  padding: 8px;
  background: #f5f5f5;
  text-align: left;
  font-weight: bold;

  @media print {
    border: 1px solid #000;
    background: white;
    padding: 4px;
  }
`;

const TableCell = styled.td`
  border: 1px solid #ddd;
  padding: 8px;

  @media print {
    border: 1px solid #000;
    padding: 4px;
  }
`;

const TotalSection = styled.div`
  text-align: right;
  margin-top: 20px;
  padding-top: 10px;
  border-top: 2px solid #333;

  @media print {
    border-top: 1px solid #000;
  }
`;

const TotalText = styled.div`
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 5px;

  @media print {
    font-size: 14px;
  }
`;

const GrandTotal = styled.div`
  font-size: 20px;
  font-weight: bold;
  color: #d32f2f;

  @media print {
    font-size: 16px;
  }
`;

const Footer = styled.div`
  text-align: center;
  margin-top: 30px;
  font-size: 12px;
  color: #666;

  @media print {
    font-size: 10px;
    margin-top: 20px;
  }
`;

const PrintButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  background: #4caf50;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  z-index: 1001;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);

  &:hover {
    background: #45a049;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  @media print {
    display: none !important;
  }
`;

const CloseButton = styled.button`
  position: fixed;
  top: 20px;
  left: 20px;
  background: #f44336;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  z-index: 1001;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);

  &:hover {
    background: #d32f2f;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  @media print {
    display: none !important;
  }
`;

export const PrintableBill: React.FC<PrintableBillProps> = ({
  items,
  total,
  billNumber,
  onClose,
  isEstimate = false,
}) => {
  const currentDate = new Date().toLocaleDateString();
  const currentTime = new Date().toLocaleTimeString();

  console.log("PrintableBill rendered with:", {
    items: items.length,
    total,
    billNumber,
  });

  const handlePrint = () => {
    try {
      // Create a new window for printing to avoid issues with the current page
      const printWindow = window.open("", "_blank", "width=800,height=600");
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>JJ Stationery Store ${
              isEstimate ? "Estimate" : "Bill"
            }</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; font-size: 12px; }
              .bill-header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 20px; }
              .store-name { font-size: 24px; margin: 0; color: #333; }
              .store-details { font-size: 12px; color: #666; margin-top: 5px; }
              .bill-info { display: flex; justify-content: space-between; margin-bottom: 20px; }
              table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
              th, td { padding: 8px; text-align: left; border: 1px solid #ddd; }
              th { background-color: #f5f5f5; font-weight: bold; }
              .total-section { text-align: right; margin-top: 20px; padding-top: 10px; border-top: 2px solid #333; }
              .grand-total { font-size: 18px; font-weight: bold; color: #d32f2f; }
              .footer { text-align: center; margin-top: 30px; font-size: 10px; color: #666; }
              .estimate-banner { background-color: #fff3cd; color: #856404; padding: 10px; text-align: center; border-radius: 4px; margin: 10px 0; border: 1px solid #ffeaa7; }
              @media print { body { margin: 0; } }
            </style>
          </head>
          <body>
            <div class="bill-header">
              <h1 class="store-name">JJ Stationery Store</h1>
              <div class="store-details">
                Shop no.5, Bharathi Nagar, Chinniampalayam, Erode - 638 104<br>
                Phone: +91 9900178626<br>
                Email: info@jjstationerystore.com
              </div>
              ${
                isEstimate
                  ? `
                <div class="estimate-banner">
                  <strong>📄 ESTIMATE / QUOTATION</strong><br>
                  <small>Not a final bill - for preview only</small>
                </div>
              `
                  : ""
              }
            </div>

            <div class="bill-info">
              <div><strong>${
                isEstimate ? "Estimate" : "Bill"
              } Number:</strong> ${
          billNumber || `${isEstimate ? "ESTIMATE" : "BILL"}-${Date.now()}`
        }</div>
              <div><strong>Date:</strong> ${currentDate}<br><strong>Time:</strong> ${currentTime}</div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Item Name</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                ${items
                  .map(
                    (item, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${item.name}</td>
                    <td>${item.qty}</td>
                    <td>₹${item.price}</td>
                    <td>₹${item.price * item.qty}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>

            <div class="total-section">
              <div><strong>Total Items: ${items.reduce(
                (sum, item) => sum + item.qty,
                0
              )}</strong></div>
              <div class="grand-total">Grand Total: ₹${total}</div>
            </div>

            <div class="footer">
              ${
                isEstimate
                  ? `
                <div>This is an estimate for your reference</div>
                <div>Prices and availability may change</div>
                <div style="margin-top: 10px;">This is a computer generated estimate - ${new Date().toLocaleString()}</div>
              `
                  : `
                <div>Thank you for shopping with us!</div>
                <div>Please visit again</div>
                <div style="margin-top: 10px;">This is a computer generated bill - ${new Date().toLocaleString()}</div>
              `
              }
            </div>
          </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();

        // Wait a bit for content to load, then print
        setTimeout(() => {
          try {
            printWindow.print();
            printWindow.close();
          } catch (printError) {
            console.error("Print failed:", printError);
            alert(
              "Print failed. Please use Ctrl+P (Cmd+P on Mac) to print manually."
            );
            printWindow.close();
          }
        }, 500);
      } else {
        // Fallback to regular print if popup is blocked
        alert(
          "Please allow popups for this site to print bills. Alternatively, use Ctrl+P (Cmd+P on Mac) to print the current page."
        );
        // Try to print the current bill content
        try {
          window.print();
        } catch (error) {
          console.error("Fallback print failed:", error);
          alert(
            "Printing is not available. Please use your browser's print function (Ctrl+P)."
          );
        }
      }
    } catch (error) {
      console.error("Print failed:", error);
      alert(
        "Print failed. Please use Ctrl+P (Cmd+P on Mac) to print manually."
      );
    }
  };

  return (
    <>
      <PrintButton onClick={handlePrint}>🖨️ Print Bill</PrintButton>
      <CloseButton onClick={onClose}>✕ Close</CloseButton>

      <BillContainer>
        <BillHeader>
          <StoreName>JJ Stationery Store</StoreName>
          <StoreDetails>
            Shop no.5, Bharathi Nagar, Chinniampalayam, Erode - 638 104
            <br />
            Phone: +91 9900178626
            <br />
            Email: info@jjstationerystore.com
          </StoreDetails>
          {isEstimate && (
            <div
              style={{
                marginTop: "10px",
                padding: "8px 15px",
                background: "#fff3cd",
                color: "#856404",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: "bold",
                textAlign: "center",
                border: "1px solid #ffeaa7",
              }}
            >
              📄 ESTIMATE / QUOTATION
              <br />
              <small style={{ fontWeight: "normal" }}>
                Not a final bill - for preview only
              </small>
            </div>
          )}
        </BillHeader>

        <BillInfo>
          <div>
            <strong>{isEstimate ? "Estimate" : "Bill"} Number:</strong>{" "}
            {billNumber || `${isEstimate ? "ESTIMATE" : "BILL"}-${Date.now()}`}
          </div>
          <div>
            <strong>Date:</strong> {currentDate}
            <br />
            <strong>Time:</strong> {currentTime}
          </div>
        </BillInfo>

        <BillTable>
          <thead>
            <tr>
              <TableHeader>S.No</TableHeader>
              <TableHeader>Item Name</TableHeader>
              <TableHeader>Quantity</TableHeader>
              <TableHeader>Price</TableHeader>
              <TableHeader>Total</TableHeader>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={item.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.qty}</TableCell>
                <TableCell>₹{item.price}</TableCell>
                <TableCell>₹{item.price * item.qty}</TableCell>
              </tr>
            ))}
          </tbody>
        </BillTable>

        <TotalSection>
          <TotalText>
            Total Items: {items.reduce((sum, item) => sum + item.qty, 0)}
          </TotalText>
          <GrandTotal>Grand Total: ₹{total}</GrandTotal>
        </TotalSection>

        <Footer>
          {isEstimate ? (
            <>
              <div>This is an estimate for your reference</div>
              <div>Prices and availability may change</div>
              <div style={{ marginTop: 10, fontSize: 10 }}>
                This is a computer generated estimate -{" "}
                {new Date().toLocaleString()}
              </div>
            </>
          ) : (
            <>
              <div>Thank you for shopping with us!</div>
              <div>Please visit again</div>
              <div style={{ marginTop: 10, fontSize: 10 }}>
                This is a computer generated bill -{" "}
                {new Date().toLocaleString()}
              </div>
            </>
          )}
        </Footer>
      </BillContainer>
    </>
  );
};
