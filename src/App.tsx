export default function App() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl">Sharks Never Sleep</h1>
      <p className="mb-10 text-xl text-neutral-600 dark:text-neutral-400">Website Design &amp; Development</p>
      <section aria-labelledby="apps" className="mb-10">
        <h2 id="apps" className="mb-3 text-sm font-semibold tracking-wide text-neutral-500 uppercase">
          Apps
        </h2>
        <div className="flex max-w-md items-center gap-4 rounded-2xl border border-neutral-200 p-4 dark:border-neutral-800">
          <a href="/passport/" className="shrink-0">
            <img
              src="/passport/icon.png"
              alt=""
              width={64}
              height={64}
              className="size-16 rounded-[22%] border border-neutral-200 dark:border-neutral-800"
            />
          </a>
          <span>
            <a href="/passport/" className="block font-semibold hover:underline">
              Have You Got Your Passport?
            </a>
            <span className="block text-neutral-600 dark:text-neutral-400">
              Snap where you put your passport. Then check the app, not your bag.
            </span>
            <a
              href="https://apps.apple.com/app/id6844947677"
              className="mt-2 inline-block rounded-full bg-neutral-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              Get it on the App Store
            </a>
          </span>
        </div>
      </section>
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
