import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { Policy } from './policy.entity';
import { InsuranceType } from './enums/insurance-type.enum';

@Controller('policies')
export class PoliciesController {
  @Post()
  create(@Body() policy: Policy): Policy {
    console.log('Saved policy:', policy);
    return policy;
  }

  @Get()
  getAll(): Policy[] {
    const policy1: Policy = new Policy();
    policy1.holder.name = 'Vasya';
    const policy2: Policy = new Policy();
    policy2.holder.name = 'Petya';
    return [policy1, policy2];
  }

  @Get(':id')
  getById(@Param('id', ParseIntPipe) id: number): Policy {
    console.log('ID:', id);
    const policy: Policy = new Policy();
    policy.holder.name = 'Vasya';
    return policy;
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  update(@Param('id', ParseIntPipe) id: number, @Body() policy: Policy): void {
    console.log('ID:', id);
    console.log('New name:', policy.holder.name);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteById(@Param('id', ParseIntPipe) id: number): void {
    console.log('Id:', id);
  }

  @Patch(':id/insurance-type/:type')
  @HttpCode(HttpStatus.NO_CONTENT)
  setRole(
    @Param('id', ParseIntPipe) id: number,
    @Param('type', new ParseEnumPipe(InsuranceType)) type: InsuranceType,
  ): void {
    console.log('Id:', id);
    console.log('Insurance Type:', type);
  }
}
