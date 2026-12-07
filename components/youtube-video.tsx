"use client"

import { useState } from "react"
import { Play } from "lucide-react"

type YoutubeVideoProps = {
  youtubeId: string
  /** Who speaks or what the video shows, used in the play button label and iframe title */
  title: string
  /** Shorts are vertical (9:16); regular videos are horizontal (16:9) */
  orientation?: "vertical" | "horizontal"
  /** Own cover image; defaults to YouTube's thumbnail */
  posterSrc?: string
  /** Load the cover right away (first video on screen, the page's LCP) instead of lazily */
  priority?: boolean
}

// Lite embed: shows only the cover until the click, so the page does not
// load YouTube's ~1MB player up front. youtube-nocookie avoids tracking cookies
// before the visitor chooses to play.
export function YoutubeVideo({
  youtubeId,
  title,
  orientation = "vertical",
  posterSrc,
  priority,
}: YoutubeVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const aspectClassName = orientation === "vertical" ? "aspect-[9/16]" : "aspect-video"

  return (
    <div className={`relative ${aspectClassName} w-full overflow-hidden rounded-card bg-foreground`}>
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
          aria-label={`Assistir ao vídeo: ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          {/* YouTube's hqdefault is 4:3 with black bars: object-cover crops it to the frame */}
          <img
            src={posterSrc ?? `https://i.ytimg.com/vi_webp/${youtubeId}/hqdefault.webp`}
            alt=""
            width={posterSrc ? 1280 : 480}
            height={posterSrc ? 720 : 360}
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
