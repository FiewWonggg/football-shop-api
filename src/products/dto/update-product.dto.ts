import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// PartialType จะทำให้ทุกฟิลด์ใน CreateProductDto เป็น Optional
export class UpdateProductDto extends PartialType(CreateProductDto) {}