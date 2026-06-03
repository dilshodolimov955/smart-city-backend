import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DevicesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    // @ts-ignore : VS Code xatoligini majburan yopish
    return (this.prisma as any).device.findMany();
  }

  async create(data: { name: string; latitude: number; longitude: number }) {
    // @ts-ignore : VS Code xatoligini majburan yopish
    return (this.prisma as any).device.create({ data });
  }
}