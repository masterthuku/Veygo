import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-8">
      <header className="flex items-center justify-between">
        <span className="rounded-md border-2 border-veygo-ink bg-veygo-plate px-3 py-1 text-xl font-black text-black">
          Veygo
        </span>
        <Link
          href="/sign-in"
          className="font-semibold underline underline-offset-4"
        >
          Sign in
        </Link>
      </header>
      <section className="my-auto py-16">
        <h1 className="max-w-2xl text-5xl font-extrabold leading-tight sm:text-7xl">
          Your next drive starts here.
        </h1>
        <p className="mt-6 max-w-lg text-lg">
          Hire cars across Kenya and pay with M-Pesa, card or cash.
        </p>
        <Link
          href="/sign-up"
          className="mt-8 inline-block rounded-md bg-veygo-green px-6 py-3 font-bold text-white"
        >
          Create an account
        </Link>
      </section>
    </main>
  );
}
