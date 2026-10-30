import { useEffect, useRef, useState } from 'react'
import type { MediaItem } from '../content'
import Icon from './Icon'

function VideoPlayer({ item }: { item: MediaItem }) {
  const video = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<
    'loading' | 'ready' | 'buffering' | 'error'
  >('loading')
  useEffect(() => {
    const player = video.current
    // Restore the source after React Strict Mode's development cleanup.
    if (player && item.video && !player.getAttribute('src'))
      player.src = item.video
    return () => {
      // Stop sound and network activity even when the dialog unmounts mid-playback.
      if (player) {
        player.pause()
        player.removeAttribute('src')
        player.load()
      }
    }
  }, [item.video])
  return (
    <div className="video-viewer">
      <video
        ref={video}
        src={item.video}
        poster={item.image.src}
        controls
        playsInline
        preload="metadata"
        aria-label={item.title}
        onLoadedMetadata={() => setStatus('ready')}
        onCanPlay={() => setStatus('ready')}
        onPlaying={() => setStatus('ready')}
        onWaiting={() => setStatus('buffering')}
        onError={() => setStatus('error')}
      >
        Your browser does not support this video.{' '}
        <a href={item.video}>Open the MP4 video</a>.
      </video>
      <p className="player-status" role="status">
        {status === 'error' ? (
          <>
            The video could not load.{' '}
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setStatus('loading')
                video.current?.load()
              }}
            >
              Try again
            </button>{' '}
            or <a href={item.video}>open the video file</a>.
          </>
        ) : status === 'loading' ? (
          'Loading video details…'
        ) : status === 'buffering' ? (
          'Buffering video…'
        ) : (
          'Use the player controls to play the video. Audio is part of the original assignment.'
        )}
      </p>
    </div>
  )
}

export default function MediaViewer({
  item,
  onClose,
}: {
  item: MediaItem
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const [zoomed, setZoomed] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    const modal = dialog.current!
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    modal.showModal()
    document.body.style.overflow = 'hidden'
    close.current?.focus()
    return () => {
      modal.querySelector('video')?.pause()
      modal.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="media-dialog"
      aria-labelledby="media-title"
      aria-describedby="media-caption"
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return
        const targets = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], video[controls], [tabindex="0"]',
          ),
        )
        const first = targets[0]
        const last = targets.at(-1)
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="dialog-panel">
        <div className="dialog-heading">
          <p className="eyebrow">
            {item.kind === 'video' ? 'Project screening' : 'A closer look'}
          </p>
          <button
            ref={close}
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
          >
            <Icon name="close" />
          </button>
        </div>
        <h2 id="media-title">{item.title}</h2>
        {item.kind === 'video' ? (
          <VideoPlayer item={item} />
        ) : (
          <>
            <div className="viewer-toolbar">
              <button
                type="button"
                className="text-link"
                onClick={() => setZoomed(!zoomed)}
                aria-pressed={zoomed}
              >
                <Icon name="expand" />
                {zoomed ? 'Fit to view' : 'View at full size'}
              </button>
              <a
                className="text-link"
                href={item.image.src}
                target="_blank"
                rel="noreferrer"
              >
                Open image <Icon name="arrow" />
                <span className="sr-only"> in a new tab</span>
              </a>
            </div>
            <div
              className={`image-viewer ${zoomed ? 'is-zoomed' : ''}`}
              tabIndex={0}
              aria-label="Image preview. Use arrow keys to scroll when enlarged."
            >
              {imageError ? (
                <p role="alert">
                  This image could not load. Please close the viewer and try
                  again.
                </p>
              ) : (
                <img
                  src={item.image.src}
                  width={item.image.width}
                  height={item.image.height}
                  alt={item.image.alt}
                  onError={() => setImageError(true)}
                />
              )}
            </div>
          </>
        )}
        <p id="media-caption" className="dialog-caption">
          {item.caption}
        </p>
      </div>
    </dialog>
  )
}
