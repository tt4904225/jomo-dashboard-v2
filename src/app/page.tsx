export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
      <main className="flex flex-col items-center gap-8 text-center px-6">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-6xl">
          JOMO Dashboard
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          Coming Soon
        </p>
        <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
      </main>
    </div>
  );
}
