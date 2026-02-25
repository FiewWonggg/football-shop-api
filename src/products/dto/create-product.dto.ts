import { IsString, IsNumber, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @IsString()
  @IsOptional() // อนุญาตให้ brand เป็น Optional
  readonly brand: string;

  @IsNotEmpty()
  @IsNumber()
  readonly price: number;

  @IsNotEmpty()
  @IsNumber()
  readonly countInStock: number;

  @IsString()
  @IsOptional() // อนุญาตให้ category เป็น Optional
  readonly category: string;

  // **สำคัญ**: นี่คือ Path ของรูปภาพที่อัปโหลดมาแล้ว (เช่น uploads/product_images/...)
  @IsNotEmpty() // ต้องมีค่าเสมอ (ถ้าไม่มีจะถูกจับโดย Frontend)
  @IsString()
  readonly imageUrl: string; 

  @IsString()
  readonly description: string;
}