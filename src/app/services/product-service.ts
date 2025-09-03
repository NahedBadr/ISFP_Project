import { Injectable } from '@angular/core';
import { Iproduct } from '../interfaces/iproduct';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  //   private products: Iproduct[] = [
  //     {
  //       id: 1,
  //       name: 'FURNATURE 1',
  //       price: '100000 EGP',
  //       imageUrl: '/photo1.jpg',
  //     },
  //     {
  //       id: 2,
  //       name: 'FURNATURE 2',
  //       price: '80000 EGP',
  //       imageUrl: '/photo2.png',
  //     },
  //     {
  //       id: 3,
  //       name: 'FURNATURE 3',
  //       price: '150000 EGP',
  //       imageUrl: '/photo3.png',
  //     },
  //     {
  //       id: 4,
  //       name: 'FURNATURE 4',
  //       price: '90000 EGP',
  //       imageUrl: '/photo4.png',
  //     },
  //     {
  //       id: 5,
  //       name: 'FURNATURE 5',
  //       price: '12000 EGP',
  //       imageUrl: '/photo5.png',
  //     },
  //     {
  //       id: 6,
  //       name: 'FURNATURE 6',
  //       price: '750000 EGP',
  //       imageUrl: '/photo6.png',
  //     },
  //   ];

  private products: Iproduct[] = [
    { id: 1, name: 'PRODUCTS.PRODUCT1', price: '100000 EGP', imageUrl: '/photo1.jpg' },
    { id: 2, name: 'PRODUCTS.PRODUCT2', price: '80000 EGP', imageUrl: '/photo2.png' },
    { id: 3, name: 'PRODUCTS.PRODUCT3', price: '150000 EGP', imageUrl: '/photo3.png' },
    { id: 4, name: 'PRODUCTS.PRODUCT4', price: '90000 EGP', imageUrl: '/photo4.png' },
    { id: 5, name: 'PRODUCTS.PRODUCT5', price: '12000 EGP', imageUrl: '/photo5.png' },
    { id: 6, name: 'PRODUCTS.PRODUCT6', price: '750000 EGP', imageUrl: '/photo6.png' },
  ];

  GetALLProduct(): Iproduct[] {
    return this.products;
  }
  GetProductById(id: number): Iproduct | undefined {
    return this.products.find((prd) => prd.id == id);
  }
}
