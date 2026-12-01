import React, { useEffect, useRef, useState } from 'react';
import { loadSvg } from '../lib/svgLoader';

/**
 * Renders one catalogue page as an inline, live SVG (never rasterised).
 * When `reveal` is true (on active spread pages), triggers separate staggered
 * reveal animations for <g> groups, standalone <text>, and buttons/accents.
 */
export default function SvgPage({
  src,
  label,
  className = '',
  onReady,
  style,
  reveal = false,
  pendingReveal = false,
  revealTrigger = 0,
  onCardClick,
}) {
  const hostRef = useRef(null);
  const [revealing, setRevealing] = useState(false);
  const [preReveal, setPreReveal] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const host = hostRef.current;
    if (!host) return;

    host.innerHTML = '';
    if (!src) {
      const placeholder = document.createElement('div');
      placeholder.style.cssText =
        'width:100%;height:100%;display:grid;place-items:center;font-size:clamp(24px,3vw,42px);font-weight:700;color:#0d3357;letter-spacing:0.02em;';
      placeholder.textContent = label || '';
      host.appendChild(placeholder);
      onReady?.();
      return;
    }

    loadSvg(src)
      .then((svg) => {
        if (cancelled || !hostRef.current) return;
        hostRef.current.innerHTML = '';
        hostRef.current.appendChild(svg);
        onReady?.();
      })
      .catch((err) => {
        if (cancelled || !hostRef.current) return;
        const box = document.createElement('div');
        box.className = 'svg-error';
        const strong = document.createElement('strong');
        strong.textContent = 'Page unavailable';
        const span = document.createElement('span');
        span.textContent = err.message;
        box.append(strong, span);
        hostRef.current.replaceChildren(box);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  useEffect(() => {
    if (!reveal) {
      setPreReveal(false);
      setRevealing(false);
      return;
    }
    setPreReveal(true);
    setRevealing(false);
    const raf = requestAnimationFrame(() => {
      setPreReveal(false);
      setRevealing(true);
    });
    const timer = setTimeout(() => {
      setRevealing(false);
    }, 3100);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [src, reveal, revealTrigger]);

  const handleClick = (e) => {
    const address = e.target.closest?.('[data-group-id="contact-address"]');
    if (address) {
      e.stopPropagation();
      window.open('https://maps.app.goo.gl/MKZatGTu76pncJuh7', '_blank', 'noopener,noreferrer');
      return;
    }

    const card = e.target.closest?.('[data-group-id^="product_card"]');
    if (!card || !hostRef.current) return;
    e.stopPropagation();
    const wasSelected = card.classList.contains('is-selected');
    hostRef.current
      .querySelectorAll('[data-group-id^="product_card"].is-selected')
      .forEach((el) => el.classList.remove('is-selected'));
    if (!wasSelected) {
      card.classList.add('is-selected');
      const id = card.getAttribute('data-group-id') || '';
      const texts = Array.from(card.querySelectorAll('text'))
        .map((t) => t.textContent?.trim())
        .filter(Boolean);
      onCardClick?.({
        id,
        title: texts[0] || id.replace(/_/g, ' '),
        details: texts.slice(1),
      });
    } else {
      onCardClick?.(null);
    }
  };

  return (
    <div
      ref={hostRef}
      className={`page-svg ${pendingReveal || preReveal ? 'page-svg--pending' : ''} ${
        revealing ? 'page-svg--reveal' : ''
      } ${className}`}
      style={style}
      role="img"
      aria-label={label || 'Catalogue page'}
      onClick={handleClick}
    />
  );
}
