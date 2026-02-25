import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. เปิดระบบ CORS (สำคัญมาก! ไม่งั้น Frontend บน Vercel จะยิง API มาไม่เข้า)
  app.enableCors({
    origin: '*', // ตอนนี้ยอมให้ทุกเว็บเรียกใช้งานได้ก่อน (ถ้าขึ้นจริงจังค่อยเปลี่ยนเป็น URL ของ Frontend)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // 2. เซ็ต Global Prefix (ถ้าคุณใช้อยู่)
  app.setGlobalPrefix('api');

  // 3. ปรับให้ใช้ PORT จากโฮสต์ (Render จะสุ่ม Port มาให้เรา ไม่ใช่ 3000 เสมอไป)
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();