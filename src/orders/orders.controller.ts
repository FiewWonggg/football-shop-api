import { Controller, Post, Body, Get, Query, Req, UseGuards, Patch, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // API สำหรับขอ PromptPay Payload (GET /api/orders/promptpay?amount=1500)
  @Get('promptpay')
  getPromptPay(@Query('amount') amount: string) {
    return this.ordersService.generatePromptPay(parseFloat(amount));
  }

  // API สำหรับสร้าง Order (POST /api/orders)
  @Post()
  async createOrder(@Body() body: any) {
    // สมมติว่ารับ userId มาจาก Body ก่อน (จริงๆ ควรดึงจาก JWT Token)
    return this.ordersService.createOrder(body.userId, body);
  }

  // API สำหรับแอดมินดึงออเดอร์ทั้งหมด (GET /api/orders)
  @Get()
  async getAllOrders() {
    return this.ordersService.findAllOrders();
  }

  // API สำหรับเปลี่ยนสถานะ (PATCH /api/orders/:id/status)
  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.ordersService.updateOrderStatus(id, status);
  }
}