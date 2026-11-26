'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowLeft, Check, MoreHorizontal, Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import { products as initialProducts, type Product } from '@/data/products'

const emptyProduct: Omit<Product, 'id'> = { name: '', category: 'Essentials', price: 0, description: '', image: '', colors: ['Black'] }

export default function AdminProductsPage() {
  const [items, setItems] = useState<Product[]>(initialProducts)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All products')
  const [editing, setEditing] = useState<Product | null>(null)
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [draft, setDraft] = useState<Omit<Product, 'id'>>(emptyProduct)
  const [notice, setNotice] = useState('')

  const categories = ['All products', ...Array.from(new Set(items.map((item) => item.category)))]
  const visible = useMemo(() => items.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) && (filter === 'All products' || item.category === filter)), [items, query, filter])

  function openAdd() { setEditing(null); setDraft(emptyProduct); setNotice(''); setIsEditorOpen(true) }
  function openEdit(item: Product) { setEditing(item); setDraft(item); setNotice(''); setIsEditorOpen(true) }
  function closeEditor() { setEditing(null); setDraft(emptyProduct); setIsEditorOpen(false) }
  function saveProduct() {
    if (!draft.name.trim()) return
    const product = { ...draft, name: draft.name.trim(), id: editing?.id ?? draft.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }
    setItems((current) => editing ? current.map((item) => item.id === editing.id ? product : item) : [product, ...current])
    setNotice(editing ? 'Product updated' : 'Product added')
    closeEditor()
  }
  function removeProduct(id: string) { setItems((current) => current.filter((item) => item.id !== id)); setNotice('Product deleted') }

  return <main className="min-h-screen bg-background text-foreground">
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-card p-6 lg:flex lg:flex-col">
        <Link href="/" className="display text-2xl tracking-tight">Men of Value</Link>
        <p className="eyebrow mt-2 text-muted-foreground">Commerce studio</p>
        <nav className="mt-14 space-y-1 text-sm">
          <Link href="/admin" className="block px-3 py-3 text-muted-foreground hover:text-foreground">Overview</Link>
          <Link href="/admin" className="block border-l-2 border-accent bg-muted px-3 py-3 font-medium">Products</Link>
          <Link href="/admin" className="block px-3 py-3 text-muted-foreground hover:text-foreground">Orders</Link>
          <Link href="/admin" className="block px-3 py-3 text-muted-foreground hover:text-foreground">Customers</Link>
        </nav>
        <div className="mt-auto border-t border-border pt-5"><Link href="/" className="text-xs text-muted-foreground hover:text-foreground">← Back to storefront</Link></div>
      </aside>
      <section className="min-w-0 flex-1">
        <header className="border-b border-border px-5 py-5 md:px-10"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4"><div><p className="eyebrow text-accent">Admin / Catalog</p><h1 className="display mt-2 text-3xl md:text-4xl">Products</h1></div><button onClick={openAdd} className="btn btn-dark"><Plus size={16} /> Add product</button></div></header>
        <div className="mx-auto max-w-7xl p-5 md:p-10">
          <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="text-sm text-muted-foreground">{items.length} products in your catalog</p>{notice && <p className="mt-2 flex items-center gap-2 text-xs text-accent"><Check size={14} /> {notice}</p>}</div><div className="flex flex-col gap-2 sm:flex-row"><label className="relative"><Search size={15} className="absolute left-3 top-3 text-muted-foreground" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="h-10 w-full border border-border bg-card pl-9 pr-3 text-sm outline-none focus:border-accent sm:w-64" /></label><select value={filter} onChange={(event) => setFilter(event.target.value)} className="h-10 border border-border bg-card px-3 text-sm outline-none">{categories.map((category) => <option key={category}>{category}</option>)}</select></div></div>
          <div className="overflow-hidden border border-border bg-card"><div className="hidden grid-cols-[1fr_130px_110px_100px_48px] gap-4 border-b border-border px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-muted-foreground md:grid"><span>Product</span><span>Category</span><span>Price</span><span>Status</span><span /></div>{visible.map((item) => <div key={item.id} className="grid gap-4 border-b border-border px-4 py-4 last:border-0 md:grid-cols-[1fr_130px_110px_100px_48px] md:items-center md:px-5"><div className="flex items-center gap-4"><div className="h-16 w-14 shrink-0 overflow-hidden bg-muted">{item.image && <img src={item.image} alt="" className="h-full w-full object-cover" />}</div><div><p className="font-medium">{item.name}</p><p className="mt-1 text-xs text-muted-foreground">SKU / {item.id.toUpperCase()}</p></div></div><p className="text-sm text-muted-foreground"><span className="mr-2 text-[10px] uppercase tracking-wider md:hidden">Category</span>{item.category}</p><p className="text-sm font-medium"><span className="mr-2 text-[10px] uppercase tracking-wider text-muted-foreground md:hidden">Price</span>${item.price}</p><span className="w-fit border border-accent/30 bg-accent/10 px-2 py-1 text-[10px] uppercase tracking-wider text-accent">Active</span><div className="flex gap-1 md:justify-end"><button aria-label={`Edit ${item.name}`} onClick={() => openEdit(item)} className="p-2 text-muted-foreground hover:text-foreground"><Pencil size={15} /></button><button aria-label={`Delete ${item.name}`} onClick={() => removeProduct(item.id)} className="p-2 text-muted-foreground hover:text-destructive"><Trash2 size={15} /></button><button aria-label="More options" className="hidden p-2 text-muted-foreground md:block"><MoreHorizontal size={15} /></button></div></div>)}{visible.length === 0 && <div className="p-12 text-center text-sm text-muted-foreground">No products match your search.</div>}</div>
        </div>
      </section>
    </div>
    {isEditorOpen && <div className="fixed inset-0 z-20 flex items-end justify-center bg-foreground/40 p-0 sm:items-center sm:p-6"><div className="w-full max-w-xl border border-border bg-background p-6 shadow-2xl sm:p-8"><div className="flex items-start justify-between"><div><p className="eyebrow text-accent">Catalog entry</p><h2 className="display mt-2 text-3xl">{editing ? 'Edit product' : 'Add product'}</h2></div><button onClick={closeEditor} aria-label="Close editor"><X size={20} /></button></div><div className="mt-7 grid gap-4 sm:grid-cols-2"><label className="sm:col-span-2"><span className="eyebrow text-muted-foreground">Product name</span><input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} className="mt-2 w-full border border-border bg-card p-3 text-sm outline-none focus:border-accent" placeholder="The Field Jacket" /></label><label><span className="eyebrow text-muted-foreground">Category</span><select value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className="mt-2 w-full border border-border bg-card p-3 text-sm outline-none"><option>Essentials</option><option>Outerwear</option><option>Shirts</option><option>Trousers</option><option>Accessories</option></select></label><label><span className="eyebrow text-muted-foreground">Price</span><input type="number" value={draft.price} onChange={(event) => setDraft({ ...draft, price: Number(event.target.value) })} className="mt-2 w-full border border-border bg-card p-3 text-sm outline-none focus:border-accent" /></label><label className="sm:col-span-2"><span className="eyebrow text-muted-foreground">Image URL</span><input value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} className="mt-2 w-full border border-border bg-card p-3 text-sm outline-none focus:border-accent" placeholder="https://..." /></label><label className="sm:col-span-2"><span className="eyebrow text-muted-foreground">Description</span><textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} rows={3} className="mt-2 w-full resize-none border border-border bg-card p-3 text-sm outline-none focus:border-accent" /></label></div><div className="mt-7 flex justify-end gap-3 border-t border-border pt-5"><button onClick={closeEditor} className="btn btn-outline">Cancel</button><button onClick={saveProduct} className="btn btn-dark">{editing ? 'Save changes' : 'Add product'}</button></div></div></div>}
  </main>
}
