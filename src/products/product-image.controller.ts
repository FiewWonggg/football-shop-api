import { Controller, Post, UseInterceptors, UploadedFile, HttpException, HttpStatus } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import upload from '../../utils/multer.config.js'; // นำเข้า Multer config

// บรรทัดนี้ถูกคอมเมนต์ออกเพื่อลด Type Conflict แต่เรายังคงต้องมี Type Definition ไฟล์ (multer.d.ts)
// import type { Express } from 'express'; 

@Controller('upload') // Endpoint หลักคือ /api/upload
export class ProductImageController {
  
  /**
   * @route POST /api/upload/product-image
   * @desc Endpoint สำหรับอัปโหลดรูปภาพสินค้า
   */
  @Post('product-image')
  // ใช้ FileInterceptor เพื่อจัดการการอัปโหลดไฟล์เดียว
  // 'image' ต้องตรงกับชื่อฟอร์มฟิลด์ที่ส่งไฟล์มาจาก Frontend
  @UseInterceptors(FileInterceptor('image', { 
    // ใช้ Multer instance ที่กำหนดไว้ใน multer.config.js
    storage: upload.storage,
    fileFilter: upload.options.fileFilter,
    limits: upload.options.limits,
  }))
  // *** แก้ไข: ใช้ 'any' เพื่อแก้ปัญหา Type Conflict ที่ป้องกันการเข้าถึง 'path' และ 'filename' ***
  async uploadProductImage(@UploadedFile() file: any) {
    if (!file) {
      throw new HttpException('ไม่พบไฟล์รูปภาพสำหรับการอัปโหลด', HttpStatus.BAD_REQUEST);
    }
    
    const filePath = file.path; 
    
    // รูปแบบเส้นทาง: uploads/product_images/ชื่อไฟล์.นามสกุล
    return {
      message: 'รูปภาพถูกอัปโหลดเรียบร้อยแล้ว',
      // ใช้ .replace เพื่อให้เส้นทางเป็นแบบ Unix style (Forward Slash)
      imagePath: filePath.replace(/\\/g, '/'),
      fileName: file.filename, 
    };
  }
}
