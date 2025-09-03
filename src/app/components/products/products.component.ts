import { Component } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { Iproduct } from '../../interfaces/iproduct';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent {
  products: Iproduct[] = [];

  constructor(private productservice: ProductService) {
    this.products = this.productservice.GetALLProduct();
  }
}
