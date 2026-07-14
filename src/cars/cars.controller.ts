import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { Car } from './car.entity';

@Controller('cars')
export class CarsController {
  @Post()
  create(@Body() car: Car): Car {
    console.log('Saved car:', car);
    return car;
  }

  @Get()
  getAll(): Car[] {
    const car1: Car = new Car();
    car1.model = 'Mazda';
    const car2: Car = new Car();
    car2.model = 'BMW';
    return [car1, car2];
  }

  @Get(':id')
  getById(@Param('id', ParseIntPipe) id: number): Car {
    console.log('ID:', id);
    const car: Car = new Car();
    car.model = 'Audi';
    return car;
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  update(@Param('id', ParseIntPipe) id: number, @Body() car: Car): void {
    console.log('ID:', id);
    console.log('New model:', car.model);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteById(@Param('id', ParseIntPipe) id: number): void {
    console.log('Id:', id);
  }
}
