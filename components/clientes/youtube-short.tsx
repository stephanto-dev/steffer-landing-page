"use client"

import { useState } from "react"
import { Play } from "lucide-react"

type YoutubeShortProps = {
  youtubeId: string
  /** Who speaks in the video, used in the play button label and iframe title */
  title: string
  priority?: boolean
}

// Lite embed: shows only the thumbnail until the click, so the home does not
// load YouTube's ~1MB player up front. youtube-nocookie avoids tracking cookies
// before the visitor chooses to play.
export function YoutubeShort({ youtubeId, title, priority }: YoutubeShortProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-card bg-foreground">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Assistir ao depoimento: ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          {/* hqdefault is 4:3 with black side bars for Shorts: object-cover crops it to 9:16 */}
          <img
            src={`https://i.ytimg.com/vi_webp/${youtubeId}/hqdefault.webp`}
            alt=""
            width={480}
            height={360}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-foreground/20 transition-colors group-hover:bg-foreground/10" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  )
}
