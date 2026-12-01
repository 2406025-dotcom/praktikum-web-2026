'use server';

import { compare } from 'bcryptjs';
import { redirect } from 'next/navigation';
import { db } from '@/prisma/db';
import { encodeSessionPayload, setSessionCookie, clearSessionCookie } from '@/lib/session';

function errorRedirect(message: string): never {
  redirect(`/login?error=${encodeURIComponent(message)}`);
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    errorRedirect('Email dan password wajib diisi.');
  }

  const user = await db.orm.User.where({ email }).first();
  if (!user || !user.password || !(await compare(password, user.password))) {
    errorRedirect('Email atau password salah.');
  }

  const token = encodeSessionPayload({
    id: user.id,
    email: user.email,
    name: user.name,
    nim: user.nim,
    role: user.role,
  });
  await setSessionCookie(token);

  redirect('/dashboard/profile');
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect('/login');
}
