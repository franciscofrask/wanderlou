import NextAuth from "next-auth";
import CredentialsProvider from 'next-auth/providers/credentials';
import * as jwt from 'jose';
import crypto from 'crypto';
import db from '@/lib/db';

export const authOptions = {
    secret: process.env.NEXTAUTH_SECRET || "tu_jwt_secret_muy_seguro",
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {},
            async authorize(credentials) {
                try {
                    const parsedData = JSON.parse(credentials.datos);
                    const email = parsedData.mail;
                    const password = parsedData.password;

                    if (!email || !password) return null;

                    // Query the MySQL database using our connection pool
                    const [rows] = await db.query(
                        'SELECT * FROM admin_users WHERE email = ? AND is_active = 1',
                        [email]
                    );

                    const dbUser = rows[0];

                    if (!dbUser) {
                        console.error("User not found or inactive");
                        return null;
                    }

                    // Calculate MD5 hash of the provided password to compare with db (since db uses MD5)
                    const hashedPassword = crypto.createHash('md5').update(password).digest('hex');

                    if (hashedPassword === dbUser.password_hash) {
                        return {
                            id: dbUser.id,
                            uid: dbUser.id.toString(),
                            nombre: dbUser.display_name,
                            cuil_cuit: null, // Depending on if you add this field later to admin_users
                            mail: dbUser.email,
                            role: 'ADMIN', // Hardcoded since we are authenticating against admin_users
                        };
                    } else {
                        console.error("Password mismatch");
                    }

                    return null;
                } catch (error) {
                    console.error("Failed to parse credentials or connect to DB:", error);
                    return null;
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            // Cuando el usuario hace login
            if (user) {
                token = {
                    ...token,
                    id: user.id,
                    uid: user.uid,
                    cuil_cuit: user.cuil_cuit,
                    nombre: user.nombre,
                    role: user.role,
                    mail: user.mail,
                };
            }
            return token;
        },
        async session({ session, token }) {
            // Generar JWT personalizado para el usuario
            try {
                const secretKey = process.env.NEXT_PUBLIC_USER_JWT || "default_jwt_secret_key";
                const expTime = process.env.NEXT_PUBLIC_USER_JWT_TIME || "8h";

                let jwt_token = await new jwt.SignJWT({
                    id: token.id,
                    uid: token.uid,
                    role: token.role
                })
                    .setProtectedHeader({ alg: 'HS256' })
                    .setExpirationTime(expTime)
                    .sign(new TextEncoder().encode(secretKey));

                if (token) {
                    session.user = {
                        id: token.id,
                        uid: token.uid,
                        nombre: token.nombre,
                        cuil_cuit: token.cuil_cuit,
                        role: token.role,
                        mail: token.mail,
                        token: jwt_token,
                    };
                }
            } catch (error) {
                console.error("Error signing custom JWT:", error);
            }
            return session;
        },
    },
    pages: {
        signIn: '/autenticacion/ingresar',
        signOut: '/autenticacion/cerrar-sesion',
    },
    session: {
        strategy: "jwt",
        maxAge: 8 * 60 * 60, // 8 horas
        updateAge: 24 * 60 * 60, // 24 horas - reduce frecuencia de actualizaciones
    },
    jwt: {
        maxAge: 8 * 60 * 60, // 8 horas
    },
    events: {
        async signIn(message) {
            // Evento de login
        },
        async signOut(message) {
            // Evento de logout
        },
        async session(message) {
            // Reducir logging de sesiones
        },
    },
    debug: process.env.NODE_ENV === "development", // Desactivar debug en producción
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
