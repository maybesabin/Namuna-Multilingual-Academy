import { headers } from "next/headers"
import jwt from "jsonwebtoken"

export default async function isAdmin(): Promise<boolean> {
    try {
        const auth = (await headers()).get("authorization")
        if (!auth || !auth.startsWith("Bearer ")) return false

        const token = auth.slice(7).trim()
        if (!token) return false

        const payload = jwt.verify(token, process.env.JWT_SECRET!) as jwt.JwtPayload

        return payload.role === "admin"
    } catch {
        return false
    }
}