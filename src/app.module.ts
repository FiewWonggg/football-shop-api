import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { UploadModule } from './uploads/upload.module';
import { AuthModule } from './auth/auth.module';
import { OrdersModule } from './orders/orders.module';
import { ServeStaticModule } from '@nestjs/serve-static'; // 👈 1. นำเข้า
import { join } from 'path'; // 👈 2. นำเข้า path

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://sneaker888:sneaker888@cluster888.hj39pjl.mongodb.net/test'),

    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'), // ชี้ไปที่โฟลเดอร์ uploads
      serveRoot: '/uploads', // ทำให้เข้าถึงผ่าน URL: http://localhost:3000/uploads/...
    }),
    
    ProductsModule,
    UploadModule,
    AuthModule,
    OrdersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }