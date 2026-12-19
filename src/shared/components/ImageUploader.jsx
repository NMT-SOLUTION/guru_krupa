import { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { uploadAdminImage } from '../../app/apiClient';
import { addToast } from '../../features/ui/uiSlice';
import { formatBytes } from '../utils/formatters';
import { prepareImageForUpload } from '../utils/imageResize';
import { Icon } from './BrandIcons';
import Button from './Button';

export default function ImageUploader({
  label = 'Image',
  value = '',
  previewSrc = '',
  folder = 'general',
  onChange,
  disabled = false,
}) {
  const dispatch = useDispatch();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  async function handleFileSelect(event) {
    const rawFile = event.target.files?.[0];
    if (!rawFile) return;
    setUploading(true);
    try {
      const optimizedFile = await prepareImageForUpload(rawFile);
      const uploaded = await uploadAdminImage(optimizedFile, folder);
      onChange(uploaded.url);
      const resizeNote =
        uploaded.resized || optimizedFile.size < rawFile.size
          ? ` (auto-resized to ${uploaded.width}×${uploaded.height}, ${formatBytes(uploaded.sizeBytes)})`
          : ` (${formatBytes(uploaded.sizeBytes)})`;
      dispatch(
        addToast({
          type: 'success',
          message: `Image uploaded & verified${resizeNote}.`,
        })
      );
    } catch (err) {
      dispatch(
        addToast({
          type: 'error',
          message: err.message || 'Image upload failed.',
        })
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  const displayImage = value || previewSrc;

  return (
    <div className="adm-uploader">
      <span className="adm-field__label">{label}</span>
      <div className="adm-uploader__row">
        <div className="adm-uploader__preview">
          {displayImage ? (
            <img src={displayImage} alt={label} />
          ) : (
            <span>No image</span>
          )}
        </div>
        <div className="adm-uploader__controls">
          <input
            type="text"
            className="adm-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image URL or upload JPEG / PNG / WEBP..."
            disabled={disabled}
          />
          <div className="adm-uploader__btns">
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
            <Button
              variant="secondary"
              size="sm"
              loading={uploading}
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
            >
              <Icon name="upload" className="adm-ico" /> Upload Photo
            </Button>
            {value && !disabled && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onChange('')}
              >
                Use Default
              </Button>
            )}
          </div>
          <small className="adm-field__help">
            Up to 15 MB &bull; Auto-resizes large photos to 1920px &bull; EXIF stripped &amp; magic-byte verified
          </small>
        </div>
      </div>
    </div>
  );
}
