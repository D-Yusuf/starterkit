import { Component, OnInit } from '@angular/core';
import { ProductsService } from './products.service';
import { CommonModule } from '@angular/common';
import { KeysPipe } from '../../pipe/keys.pipe';
import { Router, ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  standalone: true,
  imports: [CommonModule, KeysPipe]
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  constructor(
    private productsService: ProductsService, 
    public router: Router, 
    private route: ActivatedRoute) { }
   getProducts() {
    this.productsService.getProducts().subscribe((res) => {
      this.products = res;
    });
  }
  async ngOnInit() {
    this.getProducts();
  }
  addProduct() {
    this.router.navigate(['add'], { relativeTo: this.route });
  }
  editProduct(id: string) {
    this.router.navigate(['edit', id], { relativeTo: this.route });
  }
  
}
