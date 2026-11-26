import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function Services() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Intro Section */}
        <section className="container-wide grid gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow text-accent">What we offer</p>
            <h1 className="display mt-5 text-7xl leading-[.9]">
              Considered service, end to end.
            </h1>
          </div>

          <div className="flex items-end">
            <p className="max-w-md text-lg leading-8 text-muted-foreground">
              From the first question to the final stitch, we take care of the
              details. Whether you need a repair, a fitting, or advice on
              caring for your pieces, our small team is here to help.
            </p>
          </div>
        </section>

        {/* Feature Image */}
        <div className="container-wide aspect-[16/8] overflow-hidden bg-muted">
          <img
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1600&q=85"
            alt="Tailor measuring fabric in a workshop"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Services Grid */}
        <section className="container-wide grid gap-8 py-20 md:grid-cols-3">
          <div>
            <p className="eyebrow text-accent">01 / Repairs</p>
            <h2 className="display mt-4 text-4xl">Made to last longer.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Worn seams, loose buttons, or small tears—we restore the pieces
              you love so they keep earning their place.
            </p>
          </div>

          <div>
            <p className="eyebrow text-accent">02 / Alterations</p>
            <h2 className="display mt-4 text-4xl">Fit, refined.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Hemming, tapering, and adjustments made by hand to suit the way
              you actually wear your clothes.
            </p>
          </div>

          <div>
            <p className="eyebrow text-accent">03 / Care Advice</p>
            <h2 className="display mt-4 text-4xl">Keep it well.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Guidance on washing, storing, and refreshing your garments so
              they age beautifully over the years.
            </p>
          </div>
        </section>

        {/* Closing Section */}
        <section className="container-wide grid gap-12 pb-20 md:grid-cols-2 md:pb-28">
          <div>
            <p className="eyebrow text-accent">Get started</p>
            <h2 className="display mt-4 text-5xl leading-[.95]">
              Tell us what you need.
            </h2>
          </div>

          <div className="flex items-end">
            <p className="max-w-md text-lg leading-8 text-muted-foreground">
              Reach out with a photo or a short description and we&apos;ll let
              you know how we can help. Most requests get a reply within two
              working days.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}