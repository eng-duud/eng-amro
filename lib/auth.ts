import { AuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';

// Hash ADMIN_PASSWORD once at module load (synchronous)
const adminHash = process.env.ADMIN_PASSWORD
  ? bcrypt.hashSync(process.env.ADMIN_PASSWORD, 10)
  : null;

export const authOptions: AuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || 'fallback-dev-secret-change-in-production',
  providers: [
    CredentialsProvider({
      id: 'admin-password',
      name: 'Master Password',
      credentials: {
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!adminHash || !credentials?.password) return null;
        const valid = await bcrypt.compare(credentials.password, adminHash);
        if (!valid) return null;
        return { id: '1', name: 'Admin', email: 'admin@engamro.com' };
      },
    }),
  ],
  session: { strategy: 'jwt', maxAge: 24 * 60 * 60 },
  pages: { signIn: '/admin/login' },
  callbacks: {
    jwt({ token }) {
      token.role = 'admin';
      return token;
    },
    session({ session, token }) {
      if (session.user) session.user.role = token.role as string;
      return session;
    },
  },
};
