import 'server-only'
import { SignJWT, jwtVerify } from 'jose'
import { SessionPayload } from '@/types/users'
import { cookies } from "next/headers";

const secretKey = process.env.CRYPT_KEY
const encodedKey = new TextEncoder().encode(secretKey)
 
export async function verifySession(tokenJWT: string) {
  try {

    const payload = await decrypt(tokenJWT);

    return payload

  }catch (error) {
    throw error;
  }
}

export async function encrypt(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(encodedKey)
}
 
export async function decrypt(session: string) {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256'],
    })

    return payload as SessionPayload
  } catch (error) {
    console.log('Failed to verify session')
  }
}