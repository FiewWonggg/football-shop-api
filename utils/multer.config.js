// utils/multer.config.js
import multer from 'multer';
import path from 'path';
import { HttpException, HttpStatus } from '@nestjs/common';

// กำหนด Disk Storage
const storage = multer.diskStorage({
    // กำหนดเส้นทางสำหรับจัดเก็บไฟล์ (โฟลเดอร์จะถูกสร้างขึ้นอัตโนมัติถ้ายังไม่มี)
    destination: (req, file, cb) => {
        // โฟลเดอร์ uploads/product_images จะถูกสร้างที่ระดับ root ของโปรเจกต์
        cb(null, 'uploads/product_images/');
    },
    // กำหนดชื่อไฟล์
    filename: (req, file, cb) => {
        // สร้างชื่อไฟล์ที่ไม่ซ้ำกันโดยใช้ timestamp และนามสกุลเดิม
        const uniqueSuffix = Date.now();
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
        // เช่น: image-1761910800000.png
    },
});

// ฟังก์ชันตรวจสอบประเภทไฟล์ (อนุญาตเฉพาะรูปภาพเท่านั้น)
const checkFileType = (file, cb) => {
    // อนุญาตนามสกุลไฟล์
    const filetypes = /jpeg|jpg|png|gif/;
    // ตรวจสอบนามสกุล
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    // ตรวจสอบ mime type
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        // ส่ง Error กลับไปที่ Multer Error Handler
        cb(new HttpException('เฉพาะไฟล์รูปภาพ (JPG, PNG, GIF) เท่านั้นที่อนุญาต', HttpStatus.BAD_REQUEST));
    }
};

// Export Multer instance
const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        checkFileType(file, cb);
    },
    limits: {
        fileSize: 5 * 1024 * 1024, // จำกัดขนาดไฟล์ไม่เกิน 5MB
    }
});

export default upload;
