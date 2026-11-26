import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
export default function Cart(){return <><SiteHeader/><main className="container-wide min-h-[55vh] py-20 md:py-28"><p className="eyebrow text-accent">Your selection</p><h1 className="display mt-4 text-6xl">The bag.</h1><div className="mt-12 border-y border-border py-16 text-center"><p className="display text-4xl">Your bag is empty.</p><p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-muted-foreground">Find something considered for the life you&apos;re building.</p><Link href="/shop" className="btn btn-primary mt-8">Continue shopping</Link></div></main><SiteFooter/></>}
