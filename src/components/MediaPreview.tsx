import type { MediaItem } from '../content'
import Icon from './Icon'

export default function MediaPreview({
  item,
  onOpen,
  className = '',
  label,
}: {
  item: MediaItem
  onOpen: (item: MediaItem) => void
  className?: string
  label?: string
}) {
  return (
    <button
      type="button"
      className={`media-preview ${className}`}
      onClick={() => onOpen(item)}
      aria-label={`${item.kind === 'video' ? 'Watch' : 'View'} ${item.title}`}
    >
      <img
        src={item.image.src}
        alt={item.image.alt}
        width={item.image.width}
        height={item.image.height}
        loading="lazy"
        decoding="async"
      />
      {item.kind === 'video' && (
        <span className="play-button">
          <Icon name="play" />
        </span>
      )}
      <span className="preview-action">
        {label ?? (item.kind === 'video' ? 'Watch video' : 'View full image')}
        <Icon name={item.kind === 'video' ? 'play' : 'expand'} />
      </span>
    </button>
  )
}
