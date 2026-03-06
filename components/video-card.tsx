import Link from 'next/link'
import { Play } from 'lucide-react'
import type { Video } from '@/lib/products'

function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100)
}

export function VideoCard({ video }: { video: Video }) {
  return (
    <Link 
      href={`/video/${video.id}`}
      className="group block"
    >
      <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-4 border border-border">
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/5 group-hover:bg-foreground/10 transition-colors">
          <div className="w-14 h-14 rounded-full bg-foreground flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 text-background ml-1" fill="currentColor" />
          </div>
        </div>
        <div className="absolute bottom-3 right-3 px-2 py-1 bg-foreground text-background text-xs font-medium rounded">
          {video.duration}
        </div>
      </div>
      <div className="space-y-2">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          {video.category}
        </span>
        <h3 className="font-semibold text-lg leading-tight group-hover:underline underline-offset-2">
          {video.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2">
          {video.description}
        </p>
        <p className="text-lg font-semibold">
          {formatPrice(video.priceInCents)}
        </p>
      </div>
    </Link>
  )
}
