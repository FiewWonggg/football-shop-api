import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  NotFoundException, // จัดการ HTTP 404
  HttpCode, // เพิ่ม HttpCode สำหรับกำหนด Status Code
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './schemas/product.schema';

@Controller('products')
// ใช้ Global Pipe สำหรับ Validation เพื่อให้มั่นใจว่า DTO ถูกตรวจสอบก่อนเข้า Controller
@UsePipes(new ValidationPipe({ transform: true }))
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  // 1. C: Create Product (POST /products)
  @Post()
  async create(@Body() createProductDto: CreateProductDto): Promise<Product> {
    // createProductDto มี imageUrl (path) ที่ผ่านการตรวจสอบแล้ว
    return this.productsService.create(createProductDto);
  }

  // 2. R: Read All Products (GET /products)
  @Get()
  async findAll(): Promise<Product[]> {
    return this.productsService.findAll();
  }

  // 3. R: Read One Product (GET /products/:id)
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Product> {
    const product = await this.productsService.findOne(id);

    if (!product) {
      throw new NotFoundException(`Product with ID "${id}" not found.`);
    }

    return product;
  }

  // 4. U: Update Product (PUT /products/:id)
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    // updateProductDto มี imageUrl (path) ที่ผ่านการตรวจสอบแล้ว
    const updatedProduct = await this.productsService.update(id, updateProductDto);

    if (!updatedProduct) {
      throw new NotFoundException(`Product with ID "${id}" not found.`);
    }

    return updatedProduct;
  }

  // 5. D: Delete Product (DELETE /products/:id)
  @Delete(':id')
  @HttpCode(204) // คืนค่า HTTP 204 No Content เมื่อลบสำเร็จ
  async remove(@Param('id') id: string): Promise<void> {
    const result = await this.productsService.remove(id);

    if (result.deletedCount === 0) {
      throw new NotFoundException(`Product with ID "${id}" not found.`);
    }
  }
}