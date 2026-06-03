import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // <-- BU JUDA MUHIM! Boshqa modullar ko'rishi uchun shart.
})
export class PrismaModule {}