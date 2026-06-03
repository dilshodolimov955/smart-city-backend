import { Controller, Get, Post, Body } from '@nestjs/common';
import { DevicesService } from './devices.service';

@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  // Barcha qurilmalarni olish
  @Get()
  findAll() {
    return this.devicesService.findAll();
  }

  // Yangi qurilma qo'shish
  @Post()
  create(@Body() data: { name: string; latitude: number; longitude: number }) {
    return this.devicesService.create(data);
  }
}