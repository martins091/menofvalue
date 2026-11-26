import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function About() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Intro Section */}
        <section className="container-wide grid gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow text-accent">Our point of view</p>
            <h1 className="display mt-5 text-7xl leading-[.9]">
              Value is in the things that last.
            </h1>
          </div>

          <div className="flex items-end">
            <p className="max-w-md text-lg leading-8 text-muted-foreground">
              Men of Value began with a simple idea: the best clothes are not
              the ones that demand attention, but the ones that earn a place in
              your life. We make fewer, better things for everyday living.
            </p>
          </div>
        </section>

        {/* Feature Image */}
        <div className="container-wide aspect-[16/8] overflow-hidden bg-muted">
          <img
            src="https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&w=1600&q=85"
            alt="Craftsperson working with natural materials"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Values Grid */}
        <section className="container-wide grid gap-8 py-20 md:grid-cols-3">
          <div>
            <p className="eyebrow text-accent">01 / Materials</p>
            <h2 className="display mt-4 text-4xl">Honest by nature.</h2>
          </div>

          <div>
            <p className="eyebrow text-accent">02 / Design</p>
            <h2 className="display mt-4 text-4xl">Less, but better.</h2>
          </div>

          <div>
            <p className="eyebrow text-accent">03 / Longevity</p>
            <h2 className="display mt-4 text-4xl">Made to be yours.</h2>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}