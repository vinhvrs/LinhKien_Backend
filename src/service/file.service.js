const express = require("express");

const Cloud = require("../config/cloud.js");
const streamifier = require('streamifier');
const { get } = require("mongoose");

async function uploadToCloudinary(buffer, folder, fileType) {
    if (!buffer) throw new Error("No file buffer provided");
    if (!Cloud) throw new Error("Cloudinary not configured");
    
    return new Promise((resolve, reject) => {
        const stream = Cloud.uploader.upload_stream(
            { 
                folder: folder || "banners",
                public_id: generatePublicId("BNR"),
                resource_type: fileType || "image"
             },
            (error, result) => {
                if (error) {
                    reject(new Error("File upload failed: " + error.message));
                } else {
                    resolve(result.secure_url);
                }
            }
        );
        streamifier.createReadStream(buffer).pipe(stream);
    });
}

async function uploadMultipleToCloudinary(files) {
    if (!files || !Array.isArray(files) || files.length === 0) {
        throw new Error("No files provided for upload");
    }
    const uploadPromises = files.map(file => uploadToCloudinary(file.buffer, "products", "image"));
    return Promise.all(uploadPromises);
}

function generatePublicId(prefix = "FILE") {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const datePart = `${yyyy}${mm}${dd}`;

  const x = String(now.getHours()).padStart(2, "0");
  const y = String(now.getMinutes()).padStart(2, "0");
  const z = String(now.getMilliseconds() % 100).padStart(2, "0");
  const suffix = `${x}${y}${z}`;

  return `${prefix}${datePart}-${suffix}`;
}

module.exports = { uploadToCloudinary, uploadMultipleToCloudinary };