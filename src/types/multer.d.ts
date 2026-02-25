import * as multer from 'multer';

// ขยาย Namespace ของ Express เพื่อรวม Type ของ Multer เข้าไป
declare global {
  namespace Express {
    namespace Multer {
      // ประกาศ Type File ที่ Multer ใช้ (เพื่อให้รู้จัก Express.Multer.File)
      interface File extends multer.File {}
    }
  }
}
