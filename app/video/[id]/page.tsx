import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Play, Clock, CheckCircle2 } from 'lucide-react'

import { Header } from '@/components/header'
import { VIDEOS } from '@/lib/products'
import { Button } from '@/components/ui/button'

function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100)
}

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const video = VIDEOS.find((v) => v.id === id)

  if (!video) {
    notFound()
  }

  const features = [
    'Lifetime access',
    'Downloadable resources',
    'HD quality video',
    'Certificate of completion',
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-12">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all videos
        </Link>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3 space-y-8">
            <div className="relative aspect-video bg-muted rounded-xl overflow-hidden border border-border">
              <div className="absolute inset-0 flex items-center justify-center bg-foreground/5">
                <div className="w-20 h-20 rounded-full bg-foreground flex items-center justify-center">
                  <Play className="w-8 h-8 text-background ml-1" fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-foreground text-background text-sm font-medium rounded-md">
                Preview
              </div>
            </div>

            <div>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                {video.category}
              </span>
              <h1 className="text-3xl font-bold tracking-tight mt-2 mb-4">
                {video.title}
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {video.description}
              </p>
            </div>

            <div className="flex items-center gap-6 py-4 border-y border-border">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">{video.duration}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-8 border border-border rounded-xl p-6 space-y-6">
              <div>
                <span className="text-4xl font-bold">
                  {formatPrice(video.priceInCents)}
                </span>
                <span className="text-muted-foreground ml-2">USD</span>
              </div>

              <Button asChild className="w-full h-12 text-base font-semibold">
                <Link href={`/checkout/${video.id}`}>
                  Purchase Video
                </Link>
              </Button>

              <div className="space-y-3 pt-4 border-t border-border">
                <p className="text-sm font-medium">This includes:</p>
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-foreground" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
