import Link from "next/link";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl md:text-5xl font-black">
        Website Sederhana dengan <span className="text-gradient">Next.js</span>
      </h1>
      <p className="mt-4 text-slate-600 max-w-prose">Ini starter simpel untuk landing page / company profile.</p>

      <div className="relative flex flex-col my-6 bg-white shadow-sm border border-slate-200 rounded-lg w-96">
        <div className="relative h-56 m-2.5 overflow-hidden text-white rounded-md">
          <img src="https://images.unsplash.com/photo-1540553016722-983e48a2cd10?ixlib=rb-1.2.1&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=80" alt="card-image" />
        </div>
        <div className="p-4">
          <h6 className="mb-2 text-slate-800 text-xl font-semibold">Website Review Check</h6>
          <p className="text-slate-600 leading-normal font-light">The place is close to Barceloneta Beach and bus stop just 2 min by walk and near to &quot;Naviglio&quot; where you can enjoy the main night life in Barcelona.</p>
        </div>
        <div className="px-4 pb-4 pt-0 mt-2">
          <button
            className="rounded-md bg-slate-800 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
          >
            Read more
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Link href="/contact" className="rounded-2xl px-5 py-3 bg-indigo-600 text-white font-semibold hover:bg-indigo-700">
          Hubungi Kami
        </Link>
        <Link href="/about" className="rounded-2xl px-5 py-3 border border-slate-300 font-semibold hover:bg-white/70">
          Tentang
        </Link>
      </div>
    </section>
  );
}
