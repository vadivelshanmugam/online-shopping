const fs = require("fs");
const path = require("path");
const https = require("https");

// Stationery item image URLs (using free stock images)
const stationeryImages = {
  "small-note":
    "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=100&h=100&fit=crop",
  "medium-note":
    "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=100&h=100&fit=crop",
  "big-note":
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=100&h=100&fit=crop",
  pencil:
    "https://images.unsplash.com/photo-1583485088034-697b5bc74d37?w=100&h=100&fit=crop",
  eraser:
    "https://images.unsplash.com/photo-1588075592446-26c4504e3c0e?w=100&h=100&fit=crop",
  sharpener:
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=100&h=100&fit=crop",
};

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filename);
    const request = https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }

      response.pipe(file);
      file.on("finish", () => {
        file.close();
        console.log(`Downloaded: ${filename}`);
        resolve(filename);
      });
    });

    request.on("error", (err) => {
      fs.unlink(filename, () => {});
      reject(err);
    });

    file.on("error", (err) => {
      fs.unlink(filename, () => {});
      reject(err);
    });
  });
}

function imageToBase64(filePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, (err, data) => {
      if (err) {
        reject(err);
        return;
      }
      const base64 = `data:image/jpeg;base64,${data.toString("base64")}`;
      resolve(base64);
    });
  });
}

async function processImages() {
  const assetsDir = path.join(__dirname, "src", "assets", "images");

  // Create assets/images directory if it doesn't exist
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  const imagePromises = Object.entries(stationeryImages).map(
    async ([key, url]) => {
      const filename = path.join(assetsDir, `${key}.jpg`);
      try {
        await downloadImage(url, filename);
        const base64 = await imageToBase64(filename);
        return { key, base64 };
      } catch (error) {
        console.error(`Error processing ${key}:`, error.message);
        return { key, base64: "" };
      }
    }
  );

  const results = await Promise.all(imagePromises);

  // Read current items.ts file
  const itemsPath = path.join(__dirname, "src", "data", "items.ts");
  let itemsContent = fs.readFileSync(itemsPath, "utf8");

  // Update the image fields
  results.forEach(({ key, base64 }) => {
    const regex = new RegExp(`(id: "${key}"[\\s\\S]*?image:\\s*)"[^"]*"`, "m");
    itemsContent = itemsContent.replace(regex, `$1"${base64}"`);
  });

  // Write back to file
  fs.writeFileSync(itemsPath, itemsContent);
  console.log("Updated items.ts with downloaded images");

  // Clean up downloaded files (optional)
  console.log("Cleaning up temporary image files...");
  Object.keys(stationeryImages).forEach((key) => {
    const filePath = path.join(assetsDir, `${key}.jpg`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  });

  console.log("Process completed!");
}

// Alternative: Use direct URLs in the items (bypassing CORS issues)
async function updateItemsWithUrls() {
  const itemsPath = path.join(__dirname, "src", "data", "items.ts");
  let itemsContent = fs.readFileSync(itemsPath, "utf8");

  // Update with direct URLs (these will work if the service allows CORS)
  const urlUpdates = {
    "small-note":
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=64&h=64&fit=crop",
    "medium-note":
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=64&h=64&fit=crop",
    "big-note":
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=64&h=64&fit=crop",
    pencil:
      "https://images.unsplash.com/photo-1583485088034-697b5bc74d37?w=64&h=64&fit=crop",
    eraser:
      "https://images.unsplash.com/photo-1588075592446-26a4504e3c0e?w=64&h=64&fit=crop",
    sharpener:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=64&h=64&fit=crop",
  };

  Object.entries(urlUpdates).forEach(([key, url]) => {
    const regex = new RegExp(`(id: "${key}"[\\s\\S]*?image:\\s*)"[^"]*"`, "m");
    itemsContent = itemsContent.replace(regex, `$1"${url}"`);
  });

  fs.writeFileSync(itemsPath, itemsContent);
  console.log("Updated items.ts with image URLs");
}

// Run the URL update method (more reliable for web apps)
updateItemsWithUrls().catch(console.error);
