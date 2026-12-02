import React, { useEffect } from 'react';
import { findProductByTitle, shouldUseImageForProduct } from '../data/products';

const DEFAULT_FEATURES = [
  {
    icon: 'mdi:lock-outline',
    feature: 'Medium-strength anaerobic threadlocker',
    benefit: 'Secures threaded fasteners while allowing future dismantling with standard tools',
  },
  {
    icon: 'mdi:vibrate',
    feature: 'Prevents loosening from vibration and shock',
    benefit: 'Reduces equipment failure in rotating assets',
  },
  {
    icon: 'mdi:water-off-outline',
    feature: 'Seals threaded assemblies',
    benefit: 'Prevents leakage through threaded joints',
  },
  {
    icon: 'mdi:oil',
    feature: 'Oil tolerant formulation',
    benefit: 'Works effectively even on lightly oil-contaminated surfaces',
  },
  {
    icon: 'mdi:cog-outline',
    feature: 'Suitable for steel, stainless steel, brass and plated metals',
    benefit: 'Broad compatibility across industrial equipment',
  },
  {
    icon: 'mdi:package-variant-closed',
    feature: 'One-component product',
    benefit: 'No mixing required, easy application',
  },
  {
    icon: 'mdi:flash-outline',
    feature: 'Fast fixture time (≤15 min)',
    benefit: 'Reduces maintenance downtime',
  },
  {
    icon: 'mdi:thermometer-high',
    feature: 'High thermal resistance',
    benefit: 'Reliable performance under elevated temperatures',
  },
  {
    icon: 'mdi:wrench-outline',
    feature: 'Maintenance-friendly disassembly',
    benefit: 'Easy servicing and repair during maintenance shutdowns',
  },
  {
    icon: 'mdi:shield-check-outline',
    feature: 'Anaerobic curing system',
    benefit: 'Cures only between metal threads, ensuring controlled performance',
  },
];

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const category = product.pageSrc?.includes('compressor')
    ? 'compressor'
    : product.pageSrc?.includes('gearbox')
      ? 'gearbox'
      : product.pageSrc?.includes('pump')
        ? 'pump'
        : 'motor';
  const videoSrc = product.video || matched?.videos?.[category] || matched?.video;
  const videoStartTime = product.videoStartTime ?? matched?.videoStartTime ?? 0;

  return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const matched = findProductByTitle(
    [product.title, ...(product.details || [])].join(' ')
  );
  const useImage = shouldUseImageForProduct(product.pageSrc, matched?.key);
  const features = product.features || matched?.features || DEFAULT_FEATURES;
  const displayTitle = matched?.title || product.title || 'Product';
  const note =
    product.note ||
    matched?.note ||
    `Use ${displayTitle} on suitable external motor components with the power disconnected.`;

  const category = product.pageSrc?.includes('compressor')
    ? 'compressor'
    : product.pageSrc?.includes('gearbox')
      ? 'gearbox'
      : product.pageSrc?.includes('pump')
        ? 'pump'
        : 'motor';
  const videoSrc = product.video || matched?.videos?.[category] || matched?.video;
  const videoStartTime = product.videoStartTime ?? matched?.videoStartTime ?? 0;

  return (
    <div
      className="product-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={product.title || 'Product Details'}
      onClick={onClose}
    >
      <button
        type="button"
        className="product-modal__close"
        onClick={onClose}
        aria-label="Close popup"
      >
        <iconify-icon icon="mdi:close" width="24" height="24" />
      </button>

      <div className="product-modal__card" onClick={(e) => e.stopPropagation()}>

        <div className="product-modal__shell">
          <div className="product-modal__media">
            {useImage ? (
              <img
                src={product.image || matched?.image || product.pageSrc || '/pages/motor-maintenance.svg'}
                alt={displayTitle}
                className="product-modal__img"
              />
            ) : videoSrc ? (
              <video
                key={videoSrc}
                src={videoSrc}
                autoPlay
                loop
                playsInline
                controls
                onLoadedMetadata={(e) => {
                  if (videoStartTime > 0) {
                    e.currentTarget.currentTime = videoStartTime;
                  }
                }}
                className="product-modal__img"
              />
            ) : (product.image || matched?.image) ? (
              <img
                src={product.image || matched?.image}
                alt={displayTitle}
                className="product-modal__img"
              />
            ) : (
              <video
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                autoPlay
                loop
                playsInline
                controls
                className="product-modal__img"
              />
            )}
          </div>

        <div className="product-modal__info">
          <div className="product-modal__table">
            <div className="product-modal__thead">
              <div>Feature</div>
              <div>Benefit to User</div>
            </div>
            <div className="product-modal__tbody">
              {features.map((row, idx) => (
                <div className="product-modal__row" key={idx}>
                  <div className="product-modal__feature">
                    <span className="product-modal__icon">
                      <iconify-icon icon={row.icon || 'mdi:check-circle-outline'} width="15" height="15" />
                    </span>
                    <span>{row.feature}</span>
                  </div>
                  <div className="product-modal__benefit">
                    <span className="product-modal__bullet">•</span>
                    <span>{row.benefit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="product-modal__note">
            <strong>Note:</strong> {note}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

