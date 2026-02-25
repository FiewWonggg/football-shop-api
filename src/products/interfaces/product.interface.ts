import { Document } from 'mongoose';

// Interface สำหรับโครงสร้างข้อมูลเมื่อดึงออกมาจากฐานข้อมูล
export interface Product extends Document {
  readonly name: string;
  readonly brand: string;
  readonly price: number;
  readonly countInStock: number;
  readonly category: string; // เช่น 'FG', 'AG', 'Turf'
  readonly imageUrl: string;
  readonly description: string;
}