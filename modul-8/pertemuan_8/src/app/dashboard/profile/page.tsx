import { cookies } from 'next/headers';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { db } from '@/prisma/db';
import { AUTH_COOKIE_NAME, decodeSessionPayload } from '@/lib/session';
import { logoutAction } from '@/app/login/actions';

function formatHakAkses(role: string): string {
  if (role === 'mahasiswa') return 'Mahasiswa';
  if (role === 'admin') return 'Administrator';
  if (role === 'dosen') return 'Dosen';
  return role;
}

async function UserProfile() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  const session = token ? decodeSessionPayload(token) : null;

  if (!session) {
    redirect('/login');
  }

  const user = await db.orm.User.where({ id: session.id }).first();
  if (!user) {
    redirect('/login');
  }

  return (
    <div className="mx-auto w-full max-w-xl rounded-lg bg-white p-8 shadow dark:bg-zinc-900">
      <h1 className="mb-6 text-2xl font-semibold text-black dark:text-zinc-50">
        Profil Pengguna
      </h1>

      <dl className="divide-y divide-zinc-200 dark:divide-zinc-700">
        <div className="flex justify-between gap-4 py-3">
          <dt className="font-medium text-zinc-600 dark:text-zinc-400">
            Nama Lengkap
          </dt>
          <dd className="text-right text-black dark:text-zinc-50">
            {user.name ?? '-'}
          </dd>
        </div>

        <div className="flex justify-between gap-4 py-3">
          <dt className="font-medium text-zinc-600 dark:text-zinc-400">NIM</dt>
          <dd className="text-right text-black dark:text-zinc-50">
            {user.nim ?? '-'}
          </dd>
        </div>

        <div className="flex justify-between gap-4 py-3">
          <dt className="font-medium text-zinc-600 dark:text-zinc-400">
            Email
          </dt>
          <dd className="text-right text-black dark:text-zinc-50">
            {user.email}
          </dd>
        </div>

        <div className="flex justify-between gap-4 py-3">
          <dt className="font-medium text-zinc-600 dark:text-zinc-400">
            Hak Akses
          </dt>
          <dd className="text-right text-black dark:text-zinc-50">
            {formatHakAkses(user.role)}
          </dd>
        </div>
      </dl>

      <form action={logoutAction} className="mt-6">
        <button
          type="submit"
          className="rounded bg-red-600 px-4 py-2 font-medium text-white"
        >
          Logout
        </button>
      </form>
    </div>
  );
}

export default function DashboardProfilePage() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black px-4 py-10">
      <Suspense fallback={<p className="text-center text-zinc-500">Memuat profil...</p>}>
        <UserProfile />
      </Suspense>
    </main>
  );
}
