import NextAuth, { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Utilisateur de test pour le développement
        // En production, vous connecterez à votre vraie base de données
        const testUser = {
          id: "1",
          email: "admin@propmanager.ai",
          password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm", // "password123"
          name: "Admin PropManager",
          plan: "PRO"
        }

        if (credentials.email !== testUser.email) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          testUser.password
        )

        if (!isPasswordValid) {
          return null
        }

        return {
          id: testUser.id,
          email: testUser.email,
          name: testUser.name,
          plan: testUser.plan,
        }
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/auth/signin",
    signUp: "/auth/signup"
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.plan = user.plan
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.plan = token.plan as string
      }
      return session
    }
  }
}

export default NextAuth(authOptions)