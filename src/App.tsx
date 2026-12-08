export default function App() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl">Sharks Never Sleep</h1>
      <p className="mb-10 text-xl text-neutral-600 dark:text-neutral-400">Website Design &amp; Development</p>
      <a
        href="https://github.com/sharksneversleep"
        className="inline-block w-fit rounded-full border border-neutral-300 px-5 py-2 font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
      >
        GitHub
      </a>
      <footer className="mt-24 text-sm text-neutral-500">© Sharks Never Sleep {new Date().getFullYear()}</footer>
    </main>
  )
}
