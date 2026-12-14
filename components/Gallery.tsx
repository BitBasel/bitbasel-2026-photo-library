'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { DAYS, VIDS, type Photo, type VidConfig } from '@/lib/content';
import { thumbUrl, fullUrl, videoUrl, videoPosterUrl, downloadUrl } from '@/lib/media';

export function Gallery({ photos }: { photos: Photo[] }) {
  const [mode, setMode] = useState<'pho' | 'vid'>('pho');
  const [dayFilter, setDayFilter] = useState('all');
  const [lbCur, setLbCur] = useState(-1);

  const navRef = useRef<HTMLElement>(null);
  const rafRef = useRef(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lbTouchX = useRef<number | null>(null);
  // Tracks the last open lightbox index so focus can be restored when it closes.
  const prevLbCurRef = useRef(-1);

  // Flat ordered list matching render order, used for lightbox prev/next.
  const order = useMemo<Photo[]>(() => {
    const result: Photo[] = [];
    for (const D of DAYS) {
      const dp = photos.filter(p => p.day === D.id);
      for (const E of D.evs) {
        result.push(...dp.filter(p => p.ev === E));
      }
    }
    return result;
  }, [photos]);

  // Map photo key → lightbox index.
  const indexMap = useMemo<Map<string, number>>(() => {
    const m = new Map<string, number>();
    order.forEach((p, i) => m.set(p.k, i));
    return m;
  }, [order]);

  // ── Body vid class ──────────────────────────────────────────────────
  useEffect(() => {
    document.body.classList.toggle('vid', mode === 'vid');
  }, [mode]);

  // ── Scroll lock + focus management for lightbox ─────────────────────
  useEffect(() => {
    if (lbCur >= 0) {
      prevLbCurRef.current = lbCur;
      document.body.style.overflow = 'hidden';
      closeRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      if (prevLbCurRef.current >= 0) {
        const el = document.querySelector<HTMLElement>(
          `.ph[data-i="${prevLbCurRef.current}"]`
        );
        el?.focus();
        prevLbCurRef.current = -1;
      }
    }
  }, [lbCur]);

  // ── Hash routing ────────────────────────────────────────────────────
  useEffect(() => {
    function applyHash(hash: string, shouldScroll: boolean) {
      if (hash === 'videos') {
        setMode('vid');
        return;
      }
      setMode('pho');
      const isDay = DAYS.some(d => d.id === hash);
      const f = isDay ? hash : 'all';
      setDayFilter(f);
      if (shouldScroll) {
        if (isDay) {
          // Let the DOM update first.
          setTimeout(() => document.getElementById('s-' + hash)?.scrollIntoView(), 50);
        } else {
          window.scrollTo(0, 0);
        }
      }
    }

    applyHash(location.hash.slice(1), false);

    function handleHashChange() {
      applyHash(location.hash.slice(1), true);
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // ── Sticky mini-bar scroll behavior ────────────────────────────────
  const stick = useCallback(() => {
    rafRef.current = 0;
    const nv = navRef.current;
    if (!nv) return;
    const nh = nv.offsetHeight;
    document.documentElement.style.setProperty('--navh', nh + 'px');

    document.querySelectorAll<HTMLElement>('.day').forEach(s => {
      if (s.style.display === 'none') return;
      const b = s.querySelector<HTMLElement>('.band');
      const m = s.querySelector<HTMLElement>('.mini');
      if (!m || !b) return;
      const r = s.getBoundingClientRect();
      const st =
        b.getBoundingClientRect().bottom <= nh + 2 && r.bottom > nh + 60;
      if (m.classList.contains('on') !== st) m.classList.toggle('on', st);
      if (st) {
        const lim = nh + 78;
        let name = '';
        s.querySelectorAll<HTMLElement>('.ev h3').forEach(h3 => {
          if (h3.getBoundingClientRect().top < lim) {
            name = (h3.firstChild as Text | null)?.textContent ?? '';
          }
        });
        const e = m.querySelector<HTMLElement>('.evnow');
        if (e && e.textContent !== name) e.textContent = name;
      }
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(stick);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', stick);
    stick();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', stick);
    };
  }, [stick]);

  // ── Lightbox keyboard navigation ────────────────────────────────────
  useEffect(() => {
    if (lbCur < 0) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLbCur(-1);
      } else if (e.key === 'ArrowLeft') {
        setLbCur(i => ((i - 1 + order.length) % order.length));
      } else if (e.key === 'ArrowRight') {
        setLbCur(i => ((i + 1) % order.length));
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lbCur, order.length]);

  // ── Lightbox helpers ─────────────────────────────────────────────────
  function openLb(i: number) {
    const len = order.length;
    if (!len) return;
    setLbCur(((i % len) + len) % len);
  }

  function handleSetMode(m: 'pho' | 'vid') {
    setMode(m);
    if (m === 'vid') history.replaceState(null, '', '#videos');
    else if (location.hash === '#videos') history.replaceState(null, '', '#all');
  }

  const lbPhoto = lbCur >= 0 ? order[lbCur] : null;
  const lbDay = lbPhoto ? DAYS.find(d => d.id === lbPhoto.day) : null;

  return (
    <>
      {/* ── Header ───────────────────────────────────────────────────── */}
      <header className="wrap top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="badge26" src="/badge2026.svg" alt="BitBasel 2026" />
        <div>
          <div className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="BitBasel" width={44} height={44} />
            <span>BitBasel Miami 2026</span>
          </div>
          <h1>The Next Renaissance, in pictures and motion.</h1>
          <p className="lede">
            <b>Dec 2 to 5, 2026, The Sagamore South Beach.</b> Photos and videos from the week
            for our partners. Open any photo to see it large and download the full-resolution
            original, or switch to Videos for the films.
          </p>
          <div className="tag">
            When you post, always tag <b>@bitbaselart</b>
            <span>Instagram, in the caption and on the photo or video.</span>
          </div>
          <div className="credit">
            <div>
              Photography: <b>Grant Pauli</b> and <b>Ben Droz</b>.
            </div>
            <div style={{ color: 'var(--mute)' }}>
              Credit the photographer named under each photo, for example &ldquo;Photo: Grant
              Pauli for @bitbaselart&rdquo;.
            </div>
          </div>
          <div className="mode" role="group" aria-label="Show">
            <button
              type="button"
              data-m="pho"
              aria-pressed={mode === 'pho'}
              onClick={() => handleSetMode('pho')}
            >
              Photos
            </button>
            <button
              type="button"
              data-m="vid"
              aria-pressed={mode === 'vid'}
              onClick={() => handleSetMode('vid')}
            >
              Videos
            </button>
          </div>
        </div>
        <div
          className="hero"
          id="hero"
          role="img"
          aria-label="Guests arriving at The Next Renaissance tent, The Sagamore South Beach"
          style={{ backgroundImage: `url(${fullUrl('ben6812')})` }}
        />
      </header>

      {/* ── Day navigation ────────────────────────────────────────────── */}
      <nav ref={navRef} aria-label="Days">
        <div className="wrap" id="nav">
          <a href="#all" data-d="all" className={dayFilter === 'all' ? 'on' : ''}>
            All days <span>{photos.length}</span>
          </a>
          {DAYS.filter(D => photos.some(p => p.day === D.id)).map(D => {
            const count = photos.filter(p => p.day === D.id).length;
            return (
              <a
                key={D.id}
                href={`#${D.id}`}
                data-d={D.id}
                className={dayFilter === D.id ? 'on' : ''}
              >
                <i style={{ background: D.c, border: '1px solid var(--rule)' }} />
                {D.name} <span>{count}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* ── Videos section ────────────────────────────────────────────── */}
      <section id="videos" aria-label="Videos">
        <div className="wrap">
          <div className="vhead">
            <h2>Videos.</h2>
            <p>
              Each film comes in two formats: 4:3 for screens and decks, 9:16 for Reels, Stories
              and TikTok. Press play to preview. Each button opens the full file in Google Drive,
              with its download button.
            </p>
          </div>
          <div className="vgrid">
            {VIDS.map((v, i) => {
              const posterKey = v.th ?? (photos.find(p => p.ev === v.ev)?.k ?? '');
              return (
                <VideoCard key={i} index={i} vid={v} posterKey={posterKey} />
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Days / photo grid ─────────────────────────────────────────── */}
      <main id="days">
        {DAYS.map(D => {
          const dp = photos.filter(p => p.day === D.id);
          if (!dp.length) return null;
          const visible = dayFilter === 'all' || dayFilter === D.id;
          return (
            <section
              key={D.id}
              className="day"
              data-day={D.id}
              id={`s-${D.id}`}
              style={{ display: visible ? '' : 'none' }}
            >
              {/* Color band */}
              <div
                className="band"
                style={{ '--c': D.c, '--fg': D.fg } as React.CSSProperties}
              >
                <div className="wrap">
                  <div style={{ minWidth: 0 }}>
                    <h2>{D.name}.</h2>
                    <span className="evnow" />
                    <p>
                      {D.date}. {D.blurb}
                    </p>
                  </div>
                  <div className="n">{dp.length} photos</div>
                </div>
              </div>

              {/* Mini sticky bar (DOM-managed by stick()) */}
              <div
                className="mini"
                style={{ '--c': D.c, '--fg': D.fg } as React.CSSProperties}
                aria-hidden="true"
              >
                <div className="wrap">
                  <b>{D.name}.</b>
                  <span className="evnow" />
                  <span className="n">{dp.length} photos</span>
                </div>
              </div>

              {/* Event subsections */}
              <div className="wrap">
                {D.evs.map(E => {
                  const ep = dp.filter(p => p.ev === E);
                  if (!ep.length) return null;
                  return (
                    <div key={E} className="ev">
                      <h3>
                        {E}
                        <span>{ep.length} photos</span>
                      </h3>
                      <div className="grid">
                        {ep.map(p => {
                          const idx = indexMap.get(p.k) ?? 0;
                          const r = p.w / p.h;
                          return (
                            <figure
                              key={p.k}
                              className="ph"
                              tabIndex={0}
                              data-i={idx}
                              style={{
                                flexGrow: r,
                                width: `calc(var(--rh) * ${r.toFixed(3)})`,
                              }}
                              onClick={() => openLb(idx)}
                              onKeyDown={e => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  openLb(idx);
                                }
                              }}
                            >
                              {/* Plain <img> — these are already-sized thumbnails */}
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img loading="lazy" src={thumbUrl(p.k)} alt={p.cap} />
                              <figcaption>{p.cap}</figcaption>
                            </figure>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
                {D.id === 'wed' && (
                  <p className="note">Edge of Tomorrow photos are still being added.</p>
                )}
              </div>
            </section>
          );
        })}
      </main>

      {/* ── Lightbox ──────────────────────────────────────────────────── */}
      <div
        className={`lb${lbCur >= 0 ? ' open' : ''}`}
        id="lb"
        role="dialog"
        aria-modal="true"
        aria-label="Photo"
        onClick={e => {
          const t = e.target as HTMLElement;
          if (t.id === 'lb' || t.classList.contains('stage')) setLbCur(-1);
        }}
        onTouchStart={e => {
          lbTouchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={e => {
          if (lbTouchX.current === null) return;
          const dx = e.changedTouches[0].clientX - lbTouchX.current;
          if (Math.abs(dx) > 50) openLb(lbCur + (dx < 0 ? 1 : -1));
          lbTouchX.current = null;
        }}
      >
        <div className="stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {lbPhoto && <img id="lbimg" src={fullUrl(lbPhoto.k)} alt={lbPhoto.cap} />}
          <button
            className="arr prev"
            id="prev"
            aria-label="Previous photo"
            onClick={() => openLb(lbCur - 1)}
          >
            ‹
          </button>
          <button
            className="arr next"
            id="next"
            aria-label="Next photo"
            onClick={() => openLb(lbCur + 1)}
          >
            ›
          </button>
          <button
            className="x"
            id="close"
            ref={closeRef}
            aria-label="Close"
            onClick={() => setLbCur(-1)}
          >
            ✕
          </button>
        </div>
        <div className="bar">
          <div className="meta">
            <span id="lbcap">{lbPhoto?.cap}</span>
            <small id="lbsub">
              {lbPhoto && lbDay
                ? `${lbDay.name}${lbDay.id === 'art' ? '' : ', ' + lbDay.date.split(', ')[1]} · ${lbPhoto.ev} · Photo: ${lbPhoto.by}`
                : ''}
            </small>
          </div>
          <div className="acts" id="lbacts">
            {lbPhoto?.id && (
              <a
                className="btn pri"
                href={`https://drive.google.com/file/d/${encodeURIComponent(lbPhoto.id)}/view`}
                target="_blank"
                rel="noopener"
              >
                Download full resolution
              </a>
            )}
            {lbPhoto && (
              <a className={`btn${lbPhoto.id ? '' : ' pri'}`} href={downloadUrl(lbPhoto.k)}>
                Download web size
              </a>
            )}
          </div>
          <div className="hint" id="lbhint">
            {lbPhoto
              ? `Tag @bitbaselart when you post. ${lbPhoto.id ? 'Full resolution opens in Google Drive, with its download button. ' : ''}Download web size saves a 2000 pixel copy.`
              : ''}
          </div>
        </div>
      </div>
    </>
  );
}

// ── VideoCard ──────────────────────────────────────────────────────────
function VideoCard({
  index,
  vid,
  posterKey,
}: {
  index: number;
  vid: VidConfig;
  posterKey: string;
}) {
  const [playing, setPlaying] = useState(false);

  const posterSrc = vid.po
    ? videoPosterUrl(vid.po)
    : posterKey
    ? fullUrl(posterKey)
    : '';

  function play() {
    if (!vid.pv || playing) return;
    setPlaying(true);
  }

  function DriveLink({ label, url }: { label: string; url: string }) {
    if (url) {
      return (
        <a href={url} target="_blank" rel="noopener" title="Full resolution in Google Drive, with its download button">
          {label} full file
        </a>
      );
    }
    return <span>{label} coming soon</span>;
  }

  return (
    <article className="vc">
      <div
        className={`th${vid.pv ? ' pv' : ''}${playing ? ' on' : ''}`}
        role={vid.pv ? 'button' : 'img'}
        {...(vid.pv ? { tabIndex: 0 } : {})}
        aria-label={`${vid.pv ? 'Play preview: ' : ''}${vid.t}`}
        style={{ backgroundImage: `url(${posterSrc})` }}
        onClick={play}
        onKeyDown={e => {
          if (vid.pv && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            play();
          }
        }}
      >
        {playing && vid.pv && (
          <video
            src={videoUrl(vid.pv)}
            poster={vid.po ? videoPosterUrl(vid.po) : undefined}
            controls
            playsInline
            preload="metadata"
            autoPlay
          />
        )}
      </div>
      <div className="bd">
        <div className="no">{String(index + 1).padStart(2, '0')}</div>
        <h3>{vid.t}</h3>
        <p>{vid.s}</p>
        <div className="acts">
          <DriveLink label="4:3" url={vid.r43} />
          <DriveLink label="9:16" url={vid.r916} />
        </div>
      </div>
    </article>
  );
}
