import { NextRequest, NextResponse } from 'next/server'
import { verifySession } from '@/lib/dataAccessLayer'
import { PrismaClient } from '@/generated/prisma/client'
import crypto from 'crypto'

const prisma = new PrismaClient()

export async function POST(req: NextRequest) {
  try {
    const session = await verifySession()

    if (!session || !session.userId) {
      return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    const { currentPassword, newPassword } = await req.json()

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: 'Preencha todos os campos.' }, { status: 400 })
    }

    // Buscar usuário
    const user = await prisma.users.findUnique({
      where: { id: session.userId },
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuário não encontrado.' }, { status: 404 })
    }

    // Validar senha atual
    const [salt, hashSalvo] = user.password.split(':')
    const hashDigitado = crypto.pbkdf2Sync(currentPassword, salt, 100000, 64, 'sha512').toString('hex')

    if (hashDigitado !== hashSalvo) {
      return NextResponse.json({ error: 'Senha atual incorreta.' }, { status: 400 })
    }

    // Validações básicas da nova senha
    if (newPassword.length < 8) {
      return NextResponse.json({ error: 'A nova senha deve ter no mínimo 8 caracteres.' }, { status: 400 })
    }

    const hasUpperCase = /[A-Z]/.test(newPassword)
    const hasLowerCase = /[a-z]/.test(newPassword)
    const hasNumber = /[0-9]/.test(newPassword)

    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
      return NextResponse.json({
        error: 'A nova senha deve conter letras maiúsculas, minúsculas e números.',
      }, { status: 400 })
    }

    // Gerar novo hash
    const newSalt = crypto.randomBytes(16).toString('hex')
    const newHash = crypto.pbkdf2Sync(newPassword, newSalt, 100000, 64, 'sha512').toString('hex')
    const passwordToStore = `${newSalt}:${newHash}`

    await prisma.users.update({
      where: { id: user.id },
      data: { password: passwordToStore },
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Erro ao alterar senha logado:', error)
    return NextResponse.json({ error: 'Erro ao alterar senha.' }, { status: 500 })
  }
}

