'use server';

import { redirect } from 'next/navigation';
import { hash } from 'bcryptjs';
import { db } from '@/prisma/db';
import { encodeSessionPayload, setSessionCookie } from '@/lib/session';

function errorRedirect(message: string): never {
  redirect(`/register?error=${encodeURIComponent(message)}`);
}

export async function registerAction(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const nim = String(formData.get('nim') ?? '').trim();
  const username = String(formData.get('username') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const confirmPassword = String(formData.get('confirmPassword') ?? '');

  if (!name || !email || !password) {
    errorRedirect('Nama, email, dan password wajib diisi.');
  }
  if (password.length < 6) {
    errorRedirect('Password minimal 6 karakter.');
  }
  if (password !== confirmPassword) {
    errorRedirect('Konfirmasi password tidak cocok.');
  }

  const existing = await db.orm.User.where({ email }).first();
  if (existing) {
    errorRedirect('Email sudah terdaftar.');
  }

  const hashed = await hash(password, 10);

  const created = await db.orm.User.create({
    email,
    name,
    nim: nim || null,
    username: username || null,
    password: hashed,
    role: 'mahasiswa',
  });

  const token = encodeSessionPayload({
    id: created.id,
    email: created.email,
    name: created.name,
    nim: created.nim,
    role: created.role,
  });
  await setSessionCookie(token);

  redirect('/dashboard/profile');
}
