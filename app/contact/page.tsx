'use client'

import { useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <SiteHeader />

      <main className="container-wide grid gap-16 py-20 md:grid-cols-2 md:py-28">
        {/* Intro Copy */}
        <div>
          <p className="eyebrow text-accent">Get in touch</p>
          <h1 className="display mt-5 text-7xl leading-[.9]">
            We&apos;re here to help.
          </h1>
          <p className="mt-8 max-w-sm text-sm leading-7 text-muted-foreground">
            Questions about fit, materials, or an order? Send us a note and our
            small team will get back to you.
          </p>
        </div>

        {/* Contact Card */}
        <div className="card-line p-6 md:p-10">
          {sent ? (
            /* Success State */
            <div className="py-16 text-center">
              <p className="eyebrow text-accent">Message received</p>
              <h2 className="display mt-4 text-4xl">
                Thank you for reaching out.
              </h2>
              <p className="mt-4 text-sm text-muted-foreground">
                We&apos;ll be in touch shortly.
              </p>
            </div>
          ) : (
            /* Form State */
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="flex flex-col gap-6"
            >
              <label className="text-xs uppercase tracking-widest">
                Name
                <input
                  required
                  className="mt-3 w-full border-b border-border bg-transparent py-3 text-sm outline-none focus:border-accent"
                />
              </label>

              <label className="text-xs uppercase tracking-widest">
                Email
                <input
                  required
                  type="email"
                  className="mt-3 w-full border-b border-border bg-transparent py-3 text-sm outline-none focus:border-accent"
                />
              </label>

              <label className="text-xs uppercase tracking-widest">
                Message
                <textarea
                  required
                  rows={4}
                  className="mt-3 w-full resize-none border-b border-border bg-transparent py-3 text-sm outline-none focus:border-accent"
                />
              </label>

              <button className="btn btn-primary mt-3">Send message</button>
            </form>
          )}
        </div>

        <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.214041241972!2d3.3576734999999998!3d6.4945621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8d7188d54fb9%3A0x97f5cbaa9d70c132!2sTinzwave%20Technology%20Innovations!5e0!3m2!1sen!2sng!4v1790714093206!5m2!1sen!2sng"
            width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
      </main>

      <SiteFooter />
    </>
  )
}