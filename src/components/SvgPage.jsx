import React, { useEffect, useRef, useState } from 'react';
import { loadSvg } from '../lib/svgLoader';

const CARD_DELAYS = {
  product_card_1: 0.45,
  product_card_2: 0.75,
  product_card_3: 1.05,
  product_card_4: 1.35,
  product_card_5: 1.65,
  product_card_6: 1.95,
  product_card_7: 2.25,
  product_card_8: 2.55,
  product_card_8_2: 2.70,
  product_card_9: 2.85,
  product_card_10: 3.15,
  product_card_11: 3.45,
  product_card_2_2: 3.45,
  product_card_11_2: 3.75,
  product_card_12: 3.75,
};

function syncDashedLineDelays(svg) {
  const cards = Array.from(svg.querySelectorAll('[data-group-id^="product_card"]')).map((el) => {
    const b = el.getBBox();
    const id = el.getAttribute('data-group-id') || '';
    return { id, delay: CARD_DELAYS[id] ?? 0.80, b };
  });
  if (!cards.length) return;

  svg.querySelectorAll('[data-group-id^="dashed_lines_"], [id^="dashed_lines_"]').forEach((line) => {
    const pts = [];
    const pathEl = typeof line.getTotalLength === 'function' ? line : line.querySelector('path, line, polyline');
    if (pathEl && typeof pathEl.getTotalLength === 'function' && typeof pathEl.getPointAtLength === 'function') {
      const len = pathEl.getTotalLength();
      pts.push(pathEl.getPointAtLength(0), pathEl.getPointAtLength(len));
    } else {
      const lb = line.getBBox();
      pts.push({ x: lb.x, y: lb.y }, { x: lb.x + lb.width, y: lb.y + lb.height });
    }
    let best = cards[0];
    let bestDist = Infinity;
    for (const c of cards) {
      for (const p of pts) {
        const dx = Math.max(c.b.x - p.x, 0, p.x - (c.b.x + c.b.width));
        const dy = Math.max(c.b.y - p.y, 0, p.y - (c.b.y + c.b.height));
        const dist = Math.hypot(dx, dy);
        if (dist < bestDist) {
          bestDist = dist;
          best = c;
        }
      }
    }
    line.style.animationDelay = `${(best.delay + 0.16).toFixed(2)}s, ${(best.delay + 0.35).toFixed(2)}s`;
  });
}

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
      const svg = hostRef.current?.querySelector('svg');
      if (svg) syncDashedLineDelays(svg);
      setPreReveal(false);
      setRevealing(true);
    });
    const timer = setTimeout(() => {
      setRevealing(false);
    }, 8000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [src, reveal]);

  const handleClick = (e) => {
    const address = e.target.closest?.('[data-group-id="contact-address"]');
    if (address) {
      e.stopPropagation();
      window.open('https://maps.app.goo.gl/MKZatGTu76pncJuh7', '_blank', 'noopener,noreferrer');
      return;
    }

    const whatsapp = e.target.closest?.('[data-group-id="contact-whatsapp"]');
    if (whatsapp) {
      e.preventDefault();
      e.stopPropagation();
      const text = encodeURIComponent(
        'Hello Pidilite GMRO Team, I would like to know more about your Asset Maintenance Program solutions.'
      );
      window.open(`https://wa.me/918655800904?text=${text}`, '_blank', 'noopener,noreferrer');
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
        pageSrc: src,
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
