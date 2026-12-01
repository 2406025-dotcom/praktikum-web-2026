import Link from 'next/link';
import { Suspense } from 'react';
import { loginAction } from './actions';

async function LoginError({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const error = params?.error;

  if (!error) return null;

  return (
    <div className="mb-4 rounded bg-red-50 text-red-700 px-3 py-2 text-sm">
      {error}
    </div>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black px-4">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-lg shadow p-8">
        <h1 className="text-2xl font-semibold mb-6 text-black dark:text-zinc-50">
          Login
        </h1>

        <Suspense fallback={null}>
          <LoginError searchParams={searchParams} />
        </Suspense>

        <form action={loginAction} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span>Email</span>
            <input
              name="email"
              type="email"
              required
              className="rounded border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span>Password</span>
            <input
              name="password"
              type="password"
              required
              className="rounded border border-zinc-300 dark:border-zinc-700 bg-transparent px-3 py-2"
            />
          </label>

          <button
            type="submit"
            className="mt-2 rounded bg-black text-white dark:bg-white dark:text-black px-4 py-2 font-medium"
          >
            Masuk
          </button>
        </form>

        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
          Belum punya akun?{' '}
          <Link href="/register" className="font-medium underline">
            Registrasi
          </Link>
        </p>
      </div>
    </div>
  );
}
