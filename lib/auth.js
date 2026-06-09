import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";

export const authConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    Credentials({
      name: "credentials",

      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const mongoose = require("mongoose");
          const bcrypt = require("bcryptjs");

          if (mongoose.connection.readyState !== 1) {
            await mongoose.connect(
              process.env.MONGODB_URI ||
                "mongodb://localhost:27017/teensphere"
            );
          }

          const db = mongoose.connection.useDb("teensphere");

          const User = db.model(
            "User",
            new mongoose.Schema({}, { strict: false })
          );

          const user = await User.findOne({
            email: credentials.email,
          });

          if (!user || !user.password) {
            return null;
          }

          const passwordsMatch = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!passwordsMatch) {
            return null;
          }

          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }

      return session;
    },
  },
};

export const { handlers, auth, signIn, signOut } =
  NextAuth(authConfig);

// IMPORTANT: this fixes all getAuthSession imports
export async function getAuthSession() {
  return await auth();
}