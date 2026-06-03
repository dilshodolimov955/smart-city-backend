import { Module } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { DevicesController } from './devices.controller';
import { PrismaModule } from '../prisma/prisma.module'; // PrismaModule ni ulaymiz

@Module({
  imports: [PrismaModule], // <-- Mana bu qator bo'lmasa, PrismaService topilmaydi
  controllers: [DevicesController],
  providers: [DevicesService],
})
export class DevicesModule {}