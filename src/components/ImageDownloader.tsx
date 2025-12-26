import React, { useState } from "react";
import styled from "styled-components";
import {
  downloadImageAsBase64,
  isValidImageDataUrl,
} from "../utils/imageUtils.ts";

const Container = styled.div`
  margin: 20px 0;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
`;

const Title = styled.h3`
  margin: 0 0 15px 0;
  color: #333;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
`;

const Button = styled.button`
  background: #2469e0;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  margin: 5px;

  &:hover {
    background: #1a5ac8;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const Preview = styled.div`
  margin: 10px 0;
  text-align: center;
`;

const PreviewImage = styled.img`
  max-width: 100px;
  max-height: 100px;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Status = styled.div<{ success: boolean }>`
  margin: 10px 0;
  padding: 10px;
  border-radius: 4px;
  background: ${({ success }) => (success ? "#d4edda" : "#f8d7da")};
  color: ${({ success }) => (success ? "#155724" : "#721c24")};
  border: 1px solid ${({ success }) => (success ? "#c3e6cb" : "#f5c6cb")};
`;

interface ImageDownloaderProps {
  onImageDownloaded?: (base64Image: string) => void;
  title?: string;
}

export const ImageDownloader: React.FC<ImageDownloaderProps> = ({
  onImageDownloaded,
  title = "Download Image from URL",
}) => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<{
    message: string;
    success: boolean;
  } | null>(null);

  const handleDownload = async () => {
    if (!url.trim()) {
      setStatus({ message: "Please enter a valid URL", success: false });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const base64Image = await downloadImageAsBase64(url);
      setPreview(base64Image);
      setStatus({ message: "Image downloaded successfully!", success: true });

      if (onImageDownloaded) {
        onImageDownloaded(base64Image);
      }
    } catch (error) {
      setStatus({
        message:
          error instanceof Error ? error.message : "Failed to download image",
        success: false,
      });
      setPreview(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
    setStatus(null);
  };

  return (
    <Container>
      <Title>{title}</Title>
      <Input
        type="url"
        placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
        value={url}
        onChange={handleUrlChange}
      />
      <Button onClick={handleDownload} disabled={loading}>
        {loading ? "Downloading..." : "Download Image"}
      </Button>

      {preview && (
        <Preview>
          <p>Preview:</p>
          <PreviewImage src={preview} alt="Downloaded image preview" />
        </Preview>
      )}

      {status && <Status success={status.success}>{status.message}</Status>}
    </Container>
  );
};
