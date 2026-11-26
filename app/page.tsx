import Link from 'next/link'
import { ArrowUpRight, MoveRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ProductCard } from '@/components/product-card'
import { products } from '@/data/products'

export default function Home() {
  return (
    <>
      <SiteHeader />
      
      <main>
        {/* Hero Section */}
        <section className="container-wide grid min-h-[640px] items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="fade-in max-w-xl">
            <p className="eyebrow text-accent">
              The spring / summer collection
            </p>
            <h1 className="display mt-6 text-6xl leading-[.9] sm:text-8xl">
              Made for the life you&apos;re building.
            </h1>
            <p className="mt-8 max-w-md text-base leading-7 text-muted-foreground">
              Considered clothing and everyday objects for men who value the details. 
              Made with better materials, designed to be lived in.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary">
                Shop the collection <ArrowUpRight size={16} />
              </Link>
              <Link href="/about" className="btn btn-outline">
                Our approach
              </Link>
            </div>
          </div>
          
          <div className="relative aspect-[4/5] overflow-hidden bg-muted md:aspect-[5/6]">
            <img 
              src="/men-of-value-hero.png" 
              alt="Man in a relaxed neutral outfit" 
              className="h-full w-full object-cover" 
            />
            <div className="absolute bottom-5 left-5 bg-background px-4 py-3">
              <p className="eyebrow text-accent">Look 01</p>
              <p className="mt-1 text-xs">The everyday uniform</p>
            </div>
          </div>
        </section>

        {/* Brand Philosophy Section */}
        <section className="bg-primary py-20 text-primary-foreground">
          <div className="container-wide flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-accent">A better standard</p>
              <h2 className="display mt-5 max-w-xl text-5xl leading-none sm:text-6xl">
                Buy less. Choose well. Make it yours.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-primary-foreground/60">
              We make pieces with purpose: honest materials, timeless silhouettes, 
              and the kind of quality that gets better with wear.
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="container-wide py-20">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow text-accent">The essentials</p>
              <h2 className="display mt-3 text-5xl">Quietly iconic.</h2>
            </div>
            <Link 
              href="/shop" 
              className="hidden items-center gap-2 text-xs uppercase tracking-widest md:flex"
            >
              View all <MoveRight size={16} />
            </Link>
          </div>
          
          <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <Link 
            href="/shop" 
            className="btn btn-outline mt-10 w-full md:hidden"
          >
            View all products
          </Link>
        </section>
      </main>
      
      <SiteFooter />
    </>
  )
}