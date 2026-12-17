import { useEffect } from 'react';
import { X } from 'lucide-react';
import './AnnouncementModal.css';

/**
 * Displays an announcement poster modal when the site opens.
 */
export default function AnnouncementModal({ open, image, alt, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open || !image) return null;

  return (
    <div
      className="announcement-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={alt || 'Institute Announcement'}
      onClick={onClose}
    >
      <div className="announcement-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="announcement-close"
          aria-label="Close announcement"
          onClick={onClose}
        >
          <X size={20} />
        </button>
        <img src={image} alt={alt} className="announcement-image" />
      </div>
    </div>
  );
}
