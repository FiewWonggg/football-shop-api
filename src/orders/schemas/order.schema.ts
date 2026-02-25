import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  // เชื่อมกับ User ว่าใครเป็นคนสั่ง
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: string;

  // รายการสินค้า (เก็บเป็น Array)
  @Prop({ required: true, type: Array })
  items: any[];

  // ยอดรวมทั้งหมด
  @Prop({ required: true })
  totalAmount: number;

  // ชื่อไฟล์สลิปโอนเงิน
  @Prop({ required: true })
  slipImage: string;

  // สถานะเริ่มต้นคือ "รอตรวจสอบ"
  @Prop({ default: 'PENDING_VERIFICATION', enum: ['PENDING_VERIFICATION', 'COMPLETED', 'CANCELLED'] })
  status: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);