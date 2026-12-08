import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { catalogue } from './config';
import { PRODUCTS } from './data/products';
import { useFlipbook } from './lib/useFlipbook';
import { registerInlineSvg } from './lib/svgLoader';
import Flipbook from './components/Flipbook';
import ContentsModal from './components/ContentsModal';
import ThumbnailsModal from './components/ThumbnailsModal';
import ShareModal from './components/ShareModal';
import Modal from './components/Modal';
import ProductModal from './components/ProductModal';
import {
  IconBook,
  IconMenu,
  IconGrid,
  IconPlay,
  IconPause,
  IconZoomIn,
  IconZoomOut,
  IconShare,
  IconVolumeOn,
  IconVolumeOff,
  IconFullscreen,
  IconExitFullscreen,
} from './components/icons';

const ZOOM_MIN = 0.75;
const ZOOM_MAX = 2.25;
const ZOOM_STEP = 0.25;
const AUTOPLAY_MS = 3200;

export default function App() {
  const [pages] = useState(() => catalogue.pages);
  const [tocOpen, setTocOpen] = useState(false);
  const [thumbsOpen, setThumbsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [bgmOn, setBgmOn] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const bgmRef = useRef(null);
  const pageFlipAudioRef = useRef(null);
  const [autoplay, setAutoplay] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [focusGroup, setFocusGroup] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const [pageInput, setPageInput] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [homeReady, setHomeReady] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 1024px) and (orientation: landscape)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px) and (orientation: landscape)');
    const onChange = (e) => setSidebarCollapsed(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Reload automatically when a new Service Worker takes control
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    let refreshing = false;
    const onControllerChange = () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    return () => navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
  }, []);

  // Preload all product videos in the background for offline stall use
  useEffect(() => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    const urls = new Set();
    PRODUCTS.forEach((p) => {
      if (p.video) urls.add(p.video);
      if (p.videos) Object.values(p.videos).forEach((u) => u && urls.add(u));
    });
    const timer = setTimeout(() => {
      urls.forEach((url) => {
        fetch(url).catch(() => {});
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let minDone = false;
    const tryHide = () => {
      if (minDone && homeReady) setLoading(false);
    };
    const minTimer = setTimeout(() => {
      minDone = true;
      tryHide();
    }, 900);
    const maxTimer = setTimeout(() => setLoading(false), 5000);
    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, [homeReady]);
  const toastTimer = useRef(null);

  const flip = useFlipbook(pages.length, { duration: 860 });

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 2600);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const audio = new Audio('/bgm.mp3');
    audio.loop = true;
    audio.volume = 0.35;
    bgmRef.current = audio;

    let unlocked = false;
    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          unlocked = true;
          setBgmOn(true);
        })
        .catch(() => {
          setBgmOn(false);
        });
    };

    tryPlay();

    const onFirstGesture = () => {
      if (!unlocked) tryPlay();
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('keydown', onFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      audio.pause();
      bgmRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = new Audio('/pageflip.mp3');
    audio.volume = 0.6;
    audio.preload = 'auto';
    pageFlipAudioRef.current = audio;
    return () => {
      audio.pause();
      pageFlipAudioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!flip.isAnimating) return;
    const audio = pageFlipAudioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }, [flip.isAnimating]);

  const toggleBgm = useCallback(() => {
    const audio = bgmRef.current;
    if (!audio) return;
    if (bgmOn) {
      audio.pause();
      setBgmOn(false);
    } else {
      audio
        .play()
        .then(() => setBgmOn(true))
        .catch(() => {
          setBgmOn(false);
          showToast('Add public/bgm.mp3 for background music');
        });
    }
  }, [bgmOn, showToast]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen?.()
        .then(() => {
          window.screen?.orientation?.lock?.('landscape').catch(() => {});
        })
        .catch(() => {});
    } else {
      window.screen?.orientation?.unlock?.();
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Build Table of Contents entries from config or pages list
  const tocEntries = useMemo(() => {
    if (Array.isArray(catalogue.contents) && catalogue.contents.length > 0) {
      return catalogue.contents;
    }
    return pages.map((p, i) => ({
      page: i,
      label: p.title || `Page ${i + 1}`,
      note:
        i === 0
          ? 'Front cover · single page'
          : i === pages.length - 1
          ? 'Back cover · single page'
          : `Page ${i + 1} · soft vector SVG`,
    }));
  }, [pages]);

  // Autoplay interval: start first flip after 1s, then continue at AUTOPLAY_MS
  useEffect(() => {
    if (!autoplay) return;
    const step = () => {
      if (flip.isAnimating) return;
      if (flip.canNext) {
        flip.next('br');
      } else {
        flip.reset();
      }
    };
    let id;
    const startTimer = setTimeout(() => {
      step();
      id = setInterval(step, AUTOPLAY_MS);
    }, 1000);
    return () => {
      clearTimeout(startTimer);
      if (id) clearInterval(id);
    };
  }, [autoplay, flip]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if (tocOpen || shareOpen) return;
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (flip.canNext) flip.next('br');
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (flip.canPrev) flip.prev('bl');
      } else if (e.key === 'Home') {
        e.preventDefault();
        flip.reset();
      } else if (e.key === 'End') {
        e.preventDefault();
        flip.goTo(flip.maxTurn);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom((z) => Math.min(ZOOM_MAX, +(z + ZOOM_STEP).toFixed(2)));
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        setZoom((z) => Math.max(ZOOM_MIN, +(z - ZOOM_STEP).toFixed(2)));
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tocOpen, shareOpen, flip]);

  const zoomIn = () =>
    setZoom((z) => Math.min(ZOOM_MAX, +(z + ZOOM_STEP).toFixed(2)));
  const zoomOut = () =>
    setZoom((z) => Math.max(ZOOM_MIN, +(z - ZOOM_STEP).toFixed(2)));
  const resetZoom = () => setZoom(1);

  const handleSelectToc = (entry) => {
    setAutoplay(false);
    flip.goToPage(entry.page);
    if (entry.target) {
      setFocusGroup(entry.target);
    } else {
      setFocusGroup(null);
    }
  };

  // Allow user to upload custom .svg files directly into the flipbook
  const handleUploadFiles = async (e) => {
    const files = [...(e.target.files || [])].filter(
      (f) => f.name.toLowerCase().endsWith('.svg') || f.type === 'image/svg+xml'
    );
    e.target.value = '';
    if (!files.length) {
      showToast('Please select one or more .svg files');
      return;
    }

    try {
      const added = [];
      for (const file of files) {
        const text = await file.text();
        const key = `uploaded://${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}-${file.name}`;
        registerInlineSvg(key, text);
        const cleanTitle = file.name
          .replace(/\.svg$/i, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        added.push({ src: key, title: cleanTitle });
      }

      const startIdx = pages.length;
      setPages((prev) => [...prev, ...added]);
      showToast(
        added.length === 1
          ? `Added "${added[0].title}" (vector SVG)`
          : `Added ${added.length} SVG pages`
      );
      setTimeout(() => flip.goToPage(startIdx), 80);
    } catch (err) {
      showToast(err.message || 'Could not load SVG file');
    }
  };

  const currentPageNum = (flip.currentPages[0] ?? 0) + 1;
  const totalPagesStr = String(pages.length).padStart(2, '0');

  const commitPageInput = () => {
    if (pageInput == null) return;
    const num = parseInt(pageInput, 10);
    setPageInput(null);
    if (!Number.isNaN(num) && num >= 1 && num <= pages.length) {
      setAutoplay(false);
      flip.goToPage(num - 1);
    }
  };

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return catalogue.link;
    return window.location.href;
  }, []);

  const tocItems = useMemo(
    () =>
      catalogue.contents ||
      pages.map((p, idx) => ({
        label: p.title,
        page: idx + 1,
      })),
    [pages]
  );

  return (
    <div
      className="app"
      onPointerUpCapture={(e) => {
        const card = e.target.closest?.('[id^="product_card"]');
        if (card) {
          e.stopPropagation();
          setSelectedCard(card.id);
        }
      }}
    >
      {/* Branded Preloader */}
      {loading && (
        <div className="app-preloader" role="status" aria-label="Loading catalogue">
          <div className="app-preloader__box">
            <img
              src="/pidilite-mro-logo.webp"
              alt="Pidilite MRO"
              className="app-preloader__logo"
            />
            <div className="app-preloader__bar">
              <div className="app-preloader__fill" />
            </div>
            <div className="app-preloader__text">Loading Digital Catalogue…</div>
          </div>
        </div>
      )}

      {/* Floating expand button when left sidebar is collapsed */}
      {sidebarCollapsed && (
        <button
          type="button"
          className="left-dock-expand"
          onClick={() => setSidebarCollapsed(false)}
          aria-label="Expand sidebar"
          title="Expand sidebar"
        >
          <iconify-icon icon="mdi:menu" width="20" height="20" />
        </button>
      )}

      {/* Left Dock: Table of Contents, Zoom & Fullscreen Controls, Page Number */}
      <aside
        className={`left-dock ${sidebarCollapsed ? 'is-collapsed' : ''}`}
        aria-label="Catalogue navigation and controls"
        aria-hidden={sidebarCollapsed}
      >
        <div className="left-dock__brand">
          <img
            src="/pidilite-mro-logo.webp"
            alt={`${catalogue.issuer} — ${catalogue.title}`}
            className="left-dock__logo"
            style={{ width: '100%', height: 'auto', maxHeight: '76px', objectFit: 'contain', display: 'block' }}
          />
          <button
            type="button"
            className="left-dock__collapse-btn"
            onClick={() => setSidebarCollapsed(true)}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            <iconify-icon icon="mdi:chevron-left" width="18" height="18" />
          </button>
        </div>

        <div className="left-dock__toc-header">Table of Contents</div>
        <nav className="left-dock__toc" aria-label="Table of contents">
          {tocItems.map((item) => {
            const isActive = currentPageNum === item.page;
            const iconMap = {
              Home: 'mdi:home-outline',
              Motor: 'mdi:engine-outline',
              Compressor: 'mdi:fan',
              Gearbox: 'mdi:cog-outline',
              Pump: 'mdi:water-pump',
              Contact: 'mdi:phone-outline',
            };
            const iconName = iconMap[item.label] || 'mdi:file-document-outline';
            return (
              <button
                key={`${item.page}-${item.label}`}
                type="button"
                className={`left-dock__toc-item ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  setAutoplay(false);
                  flip.goToPage(item.page - 1);
                  if (item.target) setFocusGroup(item.target);
                }}
              >
                <iconify-icon icon={iconName} width="16" height="16" style={{ flexShrink: 0 }} />
                <span className="left-dock__toc-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="left-dock__controls">
          <div className="left-dock__zoom" role="group" aria-label="Zoom controls">
            <button
              type="button"
              className="tool"
              onClick={zoomOut}
              disabled={zoom <= ZOOM_MIN}
              aria-label="Zoom out"
              title="Zoom out (-)"
            >
              <IconZoomOut />
            </button>
            <button
              type="button"
              className="tool zoom-readout"
              onClick={resetZoom}
              title="Reset zoom (0)"
              aria-label={`Current zoom ${Math.round(zoom * 100)} percent. Click to reset.`}
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="tool"
              onClick={zoomIn}
              disabled={zoom >= ZOOM_MAX}
              aria-label="Zoom in"
              title="Zoom in (+)"
            >
              <IconZoomIn />
            </button>
          </div>

          <button
            type="button"
            className="tool left-dock__fullscreen"
            onClick={toggleFullscreen}
            aria-pressed={isFullscreen}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <IconExitFullscreen /> : <IconFullscreen />}
            <span className="tool__label">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>
        </div>

        <div className="left-dock__pager">
          <span>PAGE</span>
          <input
            type="text"
            inputMode="numeric"
            className="pager-input"
            aria-label="Current page number"
            value={
              pageInput != null
                ? pageInput
                : String(currentPageNum).padStart(2, '0')
            }
            onFocus={(e) => {
              setPageInput(String(currentPageNum));
              e.target.select();
            }}
            onChange={(e) => setPageInput(e.target.value.replace(/\D/g, ''))}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.currentTarget.blur();
              } else if (e.key === 'Escape') {
                setPageInput(null);
                e.currentTarget.blur();
              }
            }}
            onBlur={commitPageInput}
          />
          <span>/ {totalPagesStr}</span>
        </div>
      </aside>

      {/* Flipbook Stage */}
      <Flipbook
        pages={pages}
        flip={flip}
        zoom={zoom}
        hardcover={false}
        focusGroup={focusGroup}
        onToast={showToast}
        onCardClick={setSelectedProduct}
        onFirstPageReady={() => setHomeReady(true)}
      />

      {/* Table of Contents Popup Modal */}
      <ContentsModal
        open={tocOpen}
        onClose={() => setTocOpen(false)}
        entries={tocEntries}
        currentPages={flip.currentPages}
        onSelect={handleSelectToc}
      />

      {/* Thumbnails Popup Modal */}
      <ThumbnailsModal
        open={thumbsOpen}
        onClose={() => setThumbsOpen(false)}
        pages={pages}
        currentPages={flip.currentPages}
        onSelect={(pageIdx) => {
          setAutoplay(false);
          flip.goToPage(pageIdx);
        }}
      />

      {/* Share Modal */}
      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        url={shareUrl}
        title={`${catalogue.issuer} — ${catalogue.title}`}
        description={`Explore the interactive ${catalogue.title} (${catalogue.subtitle}) digital flipbook catalogue:`}
        toast={showToast}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Dummy Product Card Modal */}
      <Modal
        open={Boolean(selectedCard)}
        onClose={() => setSelectedCard(null)}
        title={selectedCard ? selectedCard.replace(/_/g, ' ').toUpperCase() : 'Product Details'}
      >
        <div style={{ padding: '4px 0 8px', color: 'var(--ink-2)', lineHeight: 1.6 }}>
          <p style={{ margin: '0 0 12px' }}>
            Dummy product details modal for <strong>{selectedCard}</strong>.
          </p>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>
            Product specifications, application notes, and pack sizes will appear here.
          </p>
        </div>
      </Modal>

      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
