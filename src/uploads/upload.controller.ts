import {
    Controller,
    Post,
    UseInterceptors,
    UploadedFile,
    // Body
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as path from 'path';

// โฟลเดอร์ที่ใช้เก็บไฟล์
const UPLOAD_DESTINATION = './uploads/product-image';
const SLIP_DESTINATION = './uploads/payment-slip'; // 👈 [เพิ่มใหม่] โฟลเดอร์สำหรับเก็บสลิป

@Controller('upload') // Base Path: /api/upload
export class UploadController {

    // ----------------------------------------------------
    // 1. อัปโหลดรูปภาพสินค้า (โค้ดเดิมของคุณ)
    // ----------------------------------------------------
    @Post('product-image') // Full Path: /api/upload/product-image
    @UseInterceptors(
        FileInterceptor('image', { // 'image' กับ formData.append ใน Frontend
            storage: diskStorage({
                destination: UPLOAD_DESTINATION,
                filename: (req, file, cb) => {
                    const filename: string = path.parse(file.originalname).name.replace(/\s/g, '') + '-' + Date.now();
                    const extension: string = path.parse(file.originalname).ext;
                    cb(null, `${filename}${extension}`);
                },
            }),
            limits: {
                fileSize: 5 * 1024 * 1024, // 5MB limit
            },
        }),
    )
    uploadProductImage(@UploadedFile() file: any) {
        if (!file) {
            throw new Error('Please select an image file.'); 
        }

        const imagePath = file.path.replace(/\\/g, '/');

        return {
            message: 'Image uploaded successfully',
            imagePath: imagePath
        };
    }

    // ----------------------------------------------------
    // 2. อัปโหลดสลิปโอนเงิน (เพิ่มใหม่ตรงนี้ครับ 👇)
    // ----------------------------------------------------
    @Post('payment-slip') // Full Path: /api/upload/payment-slip
    @UseInterceptors(
        FileInterceptor('slip', { // 👈 รับค่าจาก Frontend ที่ชื่อ 'slip'
            storage: diskStorage({
                destination: SLIP_DESTINATION,
                filename: (req, file, cb) => {
                    // สร้างชื่อไฟล์สลิปแบบสุ่ม
                    const filename: string = 'slip-' + Date.now() + '-' + Math.round(Math.random() * 1e9);
                    const extension: string = path.parse(file.originalname).ext;
                    cb(null, `${filename}${extension}`);
                },
            }),
            limits: {
                fileSize: 5 * 1024 * 1024, // 5MB limit
            },
        }),
    )
    uploadPaymentSlip(@UploadedFile() file: any) {
        if (!file) {
            throw new Error('Please select a slip image file.');
        }

        const slipPath = file.path.replace(/\\/g, '/');

        // คืนค่า Path ที่จะนำไปเก็บใน MongoDB คู่กับ Order
        return {
            message: 'Slip uploaded successfully',
            filename: slipPath 
        };
    }
}