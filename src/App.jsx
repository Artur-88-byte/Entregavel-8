import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useParams } from 'react-router-dom'

const API = 'https://restcountries.com/v3.1'
const fields = 'name,capital,region,population,flags,cca3'

function Header() {
  return <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
      <Link to="/" className="flex items-center gap-3 font-black tracking-tight text-2xl text-ink">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-500 text-white">A</span> atlas
      </Link>
      <span className="hidden text-sm font-medium text-slate-500 sm:block">Um mundo de descobertas</span>
      <Link to="/" className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold hover:bg-slate-200">Explorar</Link>
    </div>
  </header>
}

function Loading() { return <div className="grid min-h-56 place-items-center text-slate-500"><div className="text-center"><div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-sky-100 border-t-sky-500" />Carregando países...</div></div> }
function ErrorMessage({ message }) { return <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-700">{message} <button className="ml-2 underline" onClick={() => location.reload()}>Tentar novamente</button></div> }
function CountryCard({ country }) {
  return <Link to={`/pais/${country.cca3}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
    <div className="h-40 overflow-hidden bg-slate-100"><img src={country.flags?.svg || country.flags?.png} alt={`Bandeira de ${country.name.common}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" /></div>
    <div className="p-5"><h2 className="mb-3 text-lg font-bold group-hover:text-sky-600">{country.name.common}</h2>
      <p className="text-sm text-slate-500"> <strong className="text-slate-700">Capital:</strong> {country.capital?.[0] || 'Não informada'}</p>
      <p className="mt-1 text-sm text-slate-500"><strong className="text-slate-700">Região:</strong> {country.region || '—'}</p>
      <p className="mt-1 text-sm text-slate-500"><strong className="text-slate-700">População:</strong> {Number(country.population).toLocaleString('pt-BR')}</p>
    </div>
  </Link>
}
function Home() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('Todos')
  useEffect(() => {
    let active = true
    fetch(`${API}/all?fields=${fields}`)
      .then(r => { if (!r.ok) throw new Error('Não foi possível consultar a API de países.'); return r.json() })
      .then(data => { if (active) setCountries(data.sort((a,b) => a.name.common.localeCompare(b.name.common))) })
      .catch(e => { if (active) setError(e.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  const filtered = useMemo(() => countries.filter(c =>
    c.name.common.toLowerCase().includes(search.toLowerCase()) &&
    (region === 'Todos' || c.region === region)
  ), [countries, search, region])
  return <>
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <p className="mb-4 text-sm font-bold uppercase tracking-[.25em] text-sky-300">Explore o planeta</p>
        <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">Conheça o mundo, <span className="text-sky-400">país por país.</span></h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">Descubra bandeiras, capitais, regiões e dados de países em uma experiência simples e intuitiva.</p>
        <div className="mt-9 grid max-w-3xl gap-3 rounded-2xl bg-white p-3 shadow-xl sm:grid-cols-[1fr_190px]">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar país pelo nome..." aria-label="Buscar país" className="min-w-0 rounded-xl px-4 py-3 text-slate-900 outline-none ring-sky-400 focus:ring-2" />
          <select value={region} onChange={e => setRegion(e.target.value)} aria-label="Filtrar por região" className="rounded-xl bg-slate-100 px-4 py-3 font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-sky-400">
            {['Todos','Africa','Americas','Asia','Europe','Oceania','Antarctic'].map(r => <option key={r} value={r}>{r === 'Todos' ? 'Todas as regiões' : r}</option>)}
          </select>
        </div>
      </div>
    </section>
    <main className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-bold uppercase tracking-widest text-sky-600">Catálogo</p><h2 className="mt-1 text-2xl font-extrabold">Países para explorar</h2></div><p className="text-sm text-slate-500">{loading ? 'Buscando dados...' : `${filtered.length} resultado(s)`}</p></div>
      {loading ? <Loading /> : error ? <ErrorMessage message={error} /> : filtered.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map(c => <CountryCard key={c.cca3} country={c} />)}</div> : <p className="rounded-2xl bg-white p-8 text-center text-slate-500">Nenhum país encontrado. Tente outro termo ou região.</p>}
    </main>
  </>
}
function CountryDetails() {
  const { code } = useParams()
  const [country, setCountry] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    fetch(`${API}/alpha/${code}`)
      .then(r => { if (!r.ok) throw new Error('País não encontrado.'); return r.json() })
      .then(data => { if (active) setCountry(data[0]) })
      .catch(e => { if (active) setError(e.message) })
    return () => { active = false }
  }, [code])
  if (error) return <main className="mx-auto max-w-4xl px-5 py-16"><ErrorMessage message={error} /><Link className="mt-5 inline-block text-sky-700 underline" to="/">Voltar</Link></main>
  if (!country) return <Loading />
  const languages = Object.values(country.languages || {}).join(', ') || 'Não informado'
  const currencies = Object.values(country.currencies || {}).map(c => `${c.name} (${c.symbol || ''})`).join(', ') || 'Não informado'
  return <main className="mx-auto max-w-5xl px-5 py-12">
    <Link to="/" className="mb-8 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm hover:text-sky-600">← Voltar aos países</Link>
    <div className="grid gap-9 rounded-3xl bg-white p-6 shadow-soft sm:p-10 md:grid-cols-2">
      <div className="flex items-center"><img src={country.flags?.svg || country.flags?.png} alt={`Bandeira de ${country.name.common}`} className="w-full rounded-xl border border-slate-100 shadow-sm" /></div>
      <div><p className="text-sm font-bold uppercase tracking-widest text-sky-600">{country.region}</p><h1 className="mt-2 text-4xl font-black">{country.name.common}</h1><p className="mt-2 text-slate-500">{country.name.official}</p>
        <dl className="mt-8 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          {[
            ['Capital', country.capital?.join(', ') || 'Não informada'],
            ['População', Number(country.population).toLocaleString('pt-BR')],
            ['Continente', country.continents?.join(', ') || country.region],
            ['Sub-região', country.subregion || 'Não informada'],
            ['Idioma(s)', languages],
            ['Moeda(s)', currencies],
            ['Área', country.area ? `${country.area.toLocaleString('pt-BR')} km²` : 'Não informada'],
            ['Código', country.cca3]
          ].map(([k,v]) => <div key={k} className="rounded-xl bg-slate-50 p-3"><dt className="font-semibold text-slate-500">{k}</dt><dd className="mt-1 font-bold text-slate-800">{v}</dd></div>)}
        </dl>
      </div>
    </div>
  </main>
}
export default function App() {
  return <div className="min-h-screen"><Header /><Routes><Route path="/" element={<Home />} /><Route path="/pais/:code" element={<CountryDetails />} /><Route path="*" element={<main className="mx-auto max-w-4xl px-5 py-20 text-center"><h1 className="text-3xl font-black">Página não encontrada</h1><Link to="/" className="mt-4 inline-block text-sky-700 underline">Voltar ao início</Link></main>} /></Routes><footer className="border-t border-slate-200 bg-white py-7 text-center text-sm text-slate-500">Feito com React, Tailwind CSS e REST Countries API · Projeto de portfólio</footer></div>
}