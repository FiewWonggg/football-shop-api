import { Module } from '@nestjs/common';
import { UploadController } from './upload.controller'; 

@Module({
  controllers: [UploadController], // นำเข้า Controller ที่จัดการการอัปโหลด
  // ไม่มี providers หรือ exports อื่นๆ สำหรับการจัดการไฟล์อย่างง่าย
})
export class UploadModule {}
