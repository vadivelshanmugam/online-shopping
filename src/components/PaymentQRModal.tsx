import React, { useState, useEffect } from "react";
import styled from "styled-components";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.22);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99;
`;
const Modal = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 30px 22px 22px 22px;
  min-width: 250px;
  max-width: 95vw;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.17);
  text-align: center;
`;
// const QRImg = styled.img`
//   width: 188px;
//   height: 188px;
//   object-fit: contain;
//   margin-bottom: 16px;
// `;
const Title = styled.div`
  font-size: 1.08em;
  font-weight: 600;
  margin-bottom: 14px;
`;
const CloseBtn = styled.button`
  position: absolute;
  top: 18px;
  right: 22px;
  background: none;
  color: #555;
  border: none;
  font-size: 1.3em;
  font-weight: 600;
  cursor: pointer;
`;

const SuccessBtn = styled.button`
  background: #28a745;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 20px;
  transition: background-color 0.2s;

  &:hover {
    background: #218838;
  }
`;

export const PaymentQRModal: React.FC<{
  onClose: () => void;
  onSuccess: () => void;
}> = ({ onClose, onSuccess }) => {
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Show success button after 3 seconds (simulating payment processing)
    const timer = setTimeout(() => {
      setShowSuccess(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleSuccess = () => {
    onSuccess();
    onClose();
  };
  return (
    <Overlay>
      <Modal>
        <CloseBtn onClick={onClose} title="Close">
          ×
        </CloseBtn>
        <Title>{showSuccess ? "Payment Processed!" : "Scan to Pay"}</Title>
        {!showSuccess ? (
          <>
            {/* <QRImg src={require("../assets/qr-demo.png")} alt="QR Pay"/> */}
            <div
              style={{
                fontSize: 13,
                marginTop: 6,
                color: "#343",
                lineHeight: 1.5,
              }}
            >
              Open your UPI app and scan this QR code to pay for your bill.
            </div>
            <div
              style={{
                fontSize: 12,
                marginTop: 15,
                color: "#666",
                fontStyle: "italic",
              }}
            >
              Processing payment... Please wait.
            </div>
          </>
        ) : (
          <>
            <div
              style={{
                fontSize: 14,
                marginTop: 6,
                color: "#28a745",
                fontWeight: 500,
                lineHeight: 1.5,
              }}
            >
              ✅ Payment received successfully!
            </div>
            <SuccessBtn onClick={handleSuccess}>
              Complete Transaction
            </SuccessBtn>
          </>
        )}
      </Modal>
    </Overlay>
  );
};
