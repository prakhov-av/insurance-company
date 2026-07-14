import { Module } from '@nestjs/common';
import { CarsController } from './cars.controller';
import { Car } from './car.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [CarsController],
  imports: [TypeOrmModule.forFeature([Car])],
})
export class CarsModule {}
