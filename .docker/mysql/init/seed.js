import fs from 'fs';
import { PrismaClient } from '../../../src/generated/prisma/index.js';

const prisma = new PrismaClient();
const sql = fs.readFileSync('./.docker/mysql/init/init.sql', 'utf8');
const statements = sql.split(';').filter(s => s.trim());

console.log('Populando o banco de dados...');

for (const statement of statements) {
  await prisma.$executeRawUnsafe(statement);
}
await prisma.$disconnect();

console.log('Banco populado com sucesso!');