import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// ใช้ Class และ Decorator เพื่อกำหนดโครงสร้าง Schema
@Schema()
export class Product extends Document {
  @Prop({ required: true })
  name: string;

  @Prop()
  brand: string;

  @Prop({ required: true })
  price: number;

  @Prop({ default: 0 })
  countInStock: number;

  @Prop({ required: true })
  category: string;

  @Prop()
  imageUrl: string;

  @Prop()
  description: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);