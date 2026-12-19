import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import multer from 'multer';
import sharp from 'sharp';
import { env } from '../config/env.js';
import { ALLOWED_IMAGE_MIME_TYPES } from '../config/security.js';
import { BadRequestError } from './AppError.js';

export const imageUploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: env.UPLOAD_MAX_MB * 1024 * 1024,
    files: 1,
  },
  fileFilter(_req, file, cb) {
    if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.mimetype)) {
      return cb(
        new BadRequestError(
          'Only JPEG, PNG, and WEBP images are permitted.'
        )
      );
    }
    return cb(null, true);
  },
});

export function detectImageSignature(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: '.jpg', mime: 'image/jpeg' };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { ext: '.png', mime: 'image/png' };
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: '.webp', mime: 'image/webp' };
  }
  return null;
}

export async function optimizeAndResizeImage(buffer, detected) {
  const maxDim = env.UPLOAD_MAX_DIMENSION || 1920;

  try {
    // Auto-rotate from EXIF orientation, then strip all EXIF/GPS metadata on output
    let pipeline = sharp(buffer, { limitInputPixels: 100_000_000 }).rotate();
    const meta = await pipeline.metadata();

    const origW = meta.width || 0;
    const origH = meta.height || 0;
    const needsResize = origW > maxDim || origH > maxDim;

    if (needsResize) {
      pipeline = pipeline.resize({
        width: maxDim,
        height: maxDim,
        fit: 'inside',
        withoutEnlargement: true,
      });
    }

    if (detected.mime === 'image/jpeg') {
      pipeline = pipeline.jpeg({ quality: 84, mozjpeg: true });
    } else if (detected.mime === 'image/png') {
      pipeline = pipeline.png({ compressionLevel: 8, adaptiveFiltering: true });
    } else if (detected.mime === 'image/webp') {
      pipeline = pipeline.webp({ quality: 84 });
    }

    const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });

    return {
      buffer: data,
      width: info.width,
      height: info.height,
      resized: needsResize,
    };
  } catch {
    throw new BadRequestError(
      'Uploaded image could not be decoded safely. Please upload a valid JPEG, PNG, or WEBP file.'
    );
  }
}

export async function persistVerifiedImage(file, folder = 'general') {
  if (!file || !file.buffer) {
    throw new BadRequestError('No image file uploaded.');
  }
  const detected = detectImageSignature(file.buffer);
  if (!detected) {
    throw new BadRequestError(
      'Uploaded file failed image signature verification (must be valid JPEG, PNG, or WEBP).'
    );
  }

  const originalSizeBytes = file.buffer.length;
  const processed = await optimizeAndResizeImage(file.buffer, detected);

  const safeFolder = String(folder).replace(/[^a-z0-9_-]/gi, '') || 'general';
  const targetDir = path.join(env.UPLOAD_DIR, safeFolder);
  await fs.mkdir(targetDir, { recursive: true });

  const fileName = `${Date.now()}-${crypto.randomUUID()}${detected.ext}`;
  const fullPath = path.join(targetDir, fileName);
  await fs.writeFile(fullPath, processed.buffer, { mode: 0o640 });

  return {
    url: `/uploads/${safeFolder}/${fileName}`,
    mimeType: detected.mime,
    sizeBytes: processed.buffer.length,
    originalSizeBytes,
    width: processed.width,
    height: processed.height,
    resized: processed.resized,
    fileName,
  };
}
