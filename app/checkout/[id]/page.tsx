import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

import { Header } from '@/components/header'
import Checkout from '@/components/checkout'
import { VIDEOS } from '@/lib/products'

function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100)
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const video = VIDEOS.find((v) => v.id === id)

  if (!video) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <Link 
          href={`/video/${video.id}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to video
        </Link>

        <div className="grid lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-3">
            <h1 className="text-2xl font-bold tracking-tight mb-2">Checkout</h1>
            <p className="text-muted-foreground">
              Complete your purchase to get instant access.
            </p>
          </div>
          <div className="lg:col-span-2">
            <div className="border border-border rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium">{video.title}</p>
                  <p className="text-sm text-muted-foreground">{video.duration}</p>
                </div>
                <p className="font-semibold">{formatPrice(video.priceInCents)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-border rounded-xl overflow-hidden">
          <Checkout videoId={video.id} />
        </div>
      </main>
    </div>
  )
}
