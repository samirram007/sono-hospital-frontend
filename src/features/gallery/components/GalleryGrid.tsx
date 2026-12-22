import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  X,
  Youtube,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import type {
  GalleryCategory,
  GalleryItem,
  GallerySize,
} from '@/features/gallery/data/gallery'
import {
  galleryCategories,
  galleryItems,
} from '@/features/gallery/data/gallery'
import '@/styles/gallery.css'

function sizeFor(item: GalleryItem): GallerySize {
  if (item.size) return item.size
  if (item.kind === 'video') return 'wide'
  if (item.aspect === 'portrait') return 'tall'
  if (item.aspect === 'landscape') return 'wide'
  return 'standard'
}

export function GalleryGrid() {
  const [category, setCategory] = useState<GalleryCategory>('All')
  const [activeId, setActiveId] = useState<string | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const filtered = useMemo(
    () =>
      category === 'All'
        ? galleryItems
        : galleryItems.filter((item) => item.category === category),
    [category],
  )

  const activeIndex = activeId
    ? filtered.findIndex((item) => item.id === activeId)
    : -1
  const active = activeIndex >= 0 ? filtered[activeIndex] : null

  const countFor = (option: GalleryCategory) =>
    option === 'All'
      ? galleryItems.length
      : galleryItems.filter((item) => item.category === option).length

  useEffect(() => {
    if (!active) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveId(null)
      }
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        const nextIndex =
          (activeIndex + direction + filtered.length) % filtered.length
        setActiveId(filtered[nextIndex].id)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [active, activeIndex, filtered])

  const step = (direction: number) => {
    if (filtered.length < 2) return
    const nextIndex =
      (activeIndex + direction + filtered.length) % filtered.length
    setActiveId(filtered[nextIndex].id)
  }

  const modal = active ? (
    <div
      className="gallery-modal"
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      onClick={() => setActiveId(null)}
    >
      <button
        ref={closeButtonRef}
        type="button"
        className="gallery-modal-close"
        aria-label="Close preview"
        onClick={() => setActiveId(null)}
      >
        <i>
          <X className="h-[1em] w-[1em]" strokeWidth={1.8} aria-hidden="true" />
        </i>
        <span>Close</span>
      </button>

      {filtered.length > 1 && (
        <>
          <button
            type="button"
            className="gallery-modal-nav prev"
            aria-label="Previous item"
            onClick={(event) => {
              event.stopPropagation()
              step(-1)
            }}
          >
            <i>
              <ChevronLeft
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
          </button>
          <button
            type="button"
            className="gallery-modal-nav next"
            aria-label="Next item"
            onClick={(event) => {
              event.stopPropagation()
              step(1)
            }}
          >
            <i>
              <ChevronRight
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
          </button>
        </>
      )}

      <figure
        className="gallery-modal-figure"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="gallery-modal-media">
          {active.kind === 'video' ? (
            <iframe
              className="gallery-modal-video"
              src={`https://www.youtube.com/embed/${active.videoId}?autoplay=1&rel=0`}
              title={active.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <img src={active.src} alt={active.title} />
          )}
        </div>
        <figcaption className="gallery-modal-caption">
          <div className="gallery-modal-text">
            <span>{active.category}</span>
            <h3>{active.title}</h3>
            <small>Tap outside or press Esc to close</small>
            {active.kind === 'video' && (
              <a
                className="gallery-modal-external"
                href={`https://www.youtube.com/watch?v=${active.videoId}`}
                target="_blank"
                rel="noreferrer"
              >
                <i>
                  <Youtube
                    className="h-[1em] w-[1em]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </i>
                Open on YouTube
              </a>
            )}
          </div>
          <span className="gallery-modal-counter">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(filtered.length).padStart(2, '0')}
          </span>
        </figcaption>
      </figure>
    </div>
  ) : null

  return (
    <>
      <div className="gallery-heading">
        <div>
          <span className="gallery-eyebrow">Our Gallery</span>
          <h2>Explore our latest events, healthcare activities, facilities and memorable moments.</h2>
        </div>
        <p>
          {galleryItems.length} moments across {galleryCategories.length - 1}{' '}
          collections — tap any tile to open the full-screen preview.
        </p>
      </div>

      <div className="gallery-filters" role="group" aria-label="Filter gallery">
        {galleryCategories.map((option) => (
          <button
            key={option}
            type="button"
            className={`gallery-filter${category === option ? ' active' : ''}`}
            aria-pressed={category === option}
            onClick={() => {
              setCategory(option)
              setActiveId(null)
            }}
          >
            {option}
            <span className="filter-count">{countFor(option)}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="gallery-empty">No gallery items in this category yet.</p>
      ) : (
        <div
          className={`gallery-masonry gallery-masonry--${
            category === 'All'
              ? 'all'
              : category === 'Videos'
                ? 'videos'
                : 'filtered'
          }`}
        >
          {filtered.map((item, index) => {
            const size = sizeFor(item)
            return (
              <article
                key={`${category}-${item.id}`}
                className={`gallery-card gallery-card--${size}`}
                style={{ animationDelay: `${Math.min(index, 10) * 40}ms` }}
              >
                <button
                  type="button"
                  className="gallery-media"
                  onClick={() => setActiveId(item.id)}
                  aria-label={`Open ${item.kind === 'video' ? 'video' : 'image'}: ${item.title}`}
                >
                  <img
                    src={item.kind === 'video' ? item.poster : item.src}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span className="gallery-card-top">
                    <span className="gallery-card-category">
                      {item.category}
                    </span>
                    {size === 'feature' && (
                      <span className="gallery-feature-badge">
                        <i>
                          <Bookmark
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        Featured
                      </span>
                    )}
                  </span>

                  {item.kind === 'video' && (
                    <span className="gallery-play" aria-hidden="true">
                      <i>
                        <Play
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </span>
                  )}

                  <span className="gallery-card-info">
                    <span className="gallery-card-title">{item.title}</span>
                    <span className="gallery-card-open" aria-hidden="true">
                      <i>
                        {item.kind === 'video' ? (
                          <Play
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        ) : (
                          <Maximize2
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        )}
                      </i>
                    </span>
                  </span>
                </button>
              </article>
            )
          })}
        </div>
      )}

      {modal && typeof document !== 'undefined'
        ? createPortal(modal, document.body)
        : null}
    </>
  )
}
