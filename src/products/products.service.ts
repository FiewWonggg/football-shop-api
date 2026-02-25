import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schemas/product.schema';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    // Inject Model และกำหนด Type ของ Model ให้เป็น Model<Product>
    @InjectModel(Product.name) private readonly productModel: Model<Product>,
  ) { }

  // 1. C: Create Product
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const createdProduct = await this.productModel.create(createProductDto);
    return createdProduct;
  }

  // 2. R: Read All Products
  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  // 3. R: Read One Product
  async findOne(id: string): Promise<Product | null> {
    return this.productModel.findById(id).exec();
  }

  // 4. U: Update Product
  // updateProductDto จะมี imageUrl เป็น path ใหม่ (ถ้ามีการอัปโหลด) หรือ path เดิม
  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product | null> {
    const updatedProduct = await this.productModel.findByIdAndUpdate(
      id,
      updateProductDto,
      {
        new: true, // ตัวเลือกนี้ทำให้คืนค่า Document ที่อัพเดตแล้ว ไม่ใช่ Document เก่า
      }
    ).exec();

    return updatedProduct; // จะเป็น Product หรือ null
  }

  // 5. D: Delete Product
  async remove(id: string): Promise<any> {
    return this.productModel.deleteOne({ _id: id }).exec();
  }
}