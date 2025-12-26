/**
 * Utility functions for downloading and processing images
 */

/**
 * Downloads an image from a URL and converts it to base64 data URL
 * @param imageUrl - The URL of the image to download
 * @returns Promise that resolves to base64 data URL string
 */
export async function downloadImageAsBase64(imageUrl: string): Promise<string> {
  try {
    const response = await fetch(imageUrl, {
      method: 'GET',
      headers: {
        'Accept': 'image/*',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to download image: ${response.status} ${response.statusText}`);
    }

    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to convert image to base64'));
        }
      };
      reader.onerror = () => reject(new Error('Error reading image file'));
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error('Error downloading image:', error);
    throw error;
  }
}

/**
 * Downloads multiple images and returns them as an object with URLs as keys
 * @param imageUrls - Object with keys as identifiers and values as image URLs
 * @returns Promise that resolves to object with base64 data URLs
 */
export async function downloadMultipleImages(imageUrls: Record<string, string>): Promise<Record<string, string>> {
  const results: Record<string, string> = {};
  const promises = Object.entries(imageUrls).map(async ([key, url]) => {
    try {
      const base64 = await downloadImageAsBase64(url);
      results[key] = base64;
    } catch (error) {
      console.error(`Failed to download image for ${key}:`, error);
      results[key] = ''; // Empty string as fallback
    }
  });

  await Promise.all(promises);
  return results;
}

/**
 * Validates if a string is a valid base64 data URL
 * @param dataUrl - The data URL to validate
 * @returns boolean indicating if it's a valid image data URL
 */
export function isValidImageDataUrl(dataUrl: string): boolean {
  return dataUrl.startsWith('data:image/') && dataUrl.includes('base64,');
}
