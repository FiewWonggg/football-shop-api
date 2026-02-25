import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from './schemas/order.schema';
import generatePayload from 'promptpay-qr'; // ไลบรารีสร้าง PromptPay

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Order.name) private orderModel: Model<OrderDocument>) {}

  // ฟังก์ชันสร้าง QR Code พร้อมเพย์ (ระบุยอดเงิน)
  generatePromptPay(amount: number) {
    const promptPayID = '0988368537'; // ⚠️ ใส่เบอร์มือถือ หรือ เลขบัตรประชาชนที่ผูกพร้อมเพย์ของคุณที่นี่
    const payload = generatePayload(promptPayID, { amount });
    return { payload };
  }

  // ฟังก์ชันบันทึก Order ลง Database
  async createOrder(userId: string, orderData: any) {
    const newOrder = new this.orderModel({
      userId,
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      slipImage: orderData.slipImage,
    });
    return await newOrder.save();
  }

  // ฟังก์ชันดึงออเดอร์ทั้งหมด (เรียงจากใหม่ไปเก่า)
  async findAllOrders() {
    return await this.orderModel.find().sort({ createdAt: -1 }).exec();
  }

  // ฟังก์ชันเปลี่ยนสถานะออเดอร์ (เช่น เปลี่ยนเป็น COMPLETED)
  async updateOrderStatus(orderId: string, status: string) {
    return await this.orderModel.findByIdAndUpdate(
      orderId, 
      { status }, 
      { new: true } // ให้คืนค่าออเดอร์ที่อัปเดตแล้วกลับมา
    );
  }
}

