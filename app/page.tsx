import { Header } from '@/components/header'
import { VideoCard } from '@/components/video-card'
import { VIDEOS } from '@/lib/products'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-balance">
            Premium Video Courses
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            High-quality video tutorials crafted with care. Learn design, animation, 
            and prototyping from industry professionals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {VIDEOS.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </main>
      
      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>All videos include lifetime access and downloadable resources.</p>
        </div>
      </footer>
    </div>
  )
}
