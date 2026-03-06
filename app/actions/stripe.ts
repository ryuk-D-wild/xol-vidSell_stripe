'use server'

import { stripe } from '@/lib/stripe'
import { VIDEOS } from '@/lib/products'

export async function startCheckoutSession(videoId: string) {
  const video = VIDEOS.find((v) => v.id === videoId)
  if (!video) {
    throw new Error(`Video with id "${videoId}" not found`)
  }

  const session = await stripe.checkout.sessions.create({
    ui_mode: 'embedded',
    redirect_on_completion: 'never',
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: video.title,
            description: video.description,
          },
          unit_amount: video.priceInCents,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
  })

  return session.client_secret
}
