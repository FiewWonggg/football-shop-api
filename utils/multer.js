import express from 'express';
import upload from '../utils/multer.js'; // นำเข้า Multer instance ที่เราสร้างไว้
import path from 'path';

const router = express.Router();

/**
 * @route POST /api/upload/product-image
 * @desc เส้นทางสำหรับอัปโหลดรูปภาพสินค้า
 * @access Public (หรืออาจเป็น Private สำหรับ Admin)
 */
// เราจะใช้ middleware 'upload.single' เพื่อจัดการไฟล์เดียว
// 'image' คือชื่อของฟอร์มฟิลด์ที่ใช้ส่งไฟล์ (ต้องตรงกับ attribute 'name' ใน <input type="file">)
router.post('/product-image', upload.single('image'), (req, res) => {
    // ตรวจสอบว่ามีไฟล์ถูกอัปโหลดสำเร็จหรือไม่
    if (req.file) {
        // req.file.path จะเก็บเส้นทางที่ไฟล์ถูกบันทึกบนเซิร์ฟเวอร์
        // รูปแบบเส้นทาง: uploads/product_images/ชื่อไฟล์.นามสกุล
        const filePath = req.file.path;

        // ส่ง response กลับไปพร้อมเส้นทางไฟล์ที่บันทึก 
        // (เราใช้ .replace เพื่อจัดการกับ backslash ใน Windows ให้เป็น forward slash สำหรับ URL)
        res.json({
            message: 'Image uploaded successfully.',
            imagePath: filePath.replace(/\\/g, '/'),
        });

    } else {
        // กรณีที่ไม่มีไฟล์ถูกส่งมา 
        res.status(400).json({ message: 'No image file provided.' });
    }
}, (error, req, res, next) => {
    // ตัวจัดการข้อผิดพลาดของ Multer (เช่น ไฟล์ไม่ใช่รูปภาพ)
    // ข้อผิดพลาดจาก checkFileType ใน utils/multer.js จะถูกส่งมาที่นี่
    res.status(400).send({ message: error.message });
});

export default router;
