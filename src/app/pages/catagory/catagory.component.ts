import { Component, OnInit } from '@angular/core';
import { CategoryService } from './catagory.service';
import { CommonModule } from '@angular/common';
import { KeysPipe } from '../../pipe/keys.pipe';
@Component({
  selector: 'app-catagory',
  templateUrl: './catagory.component.html',
  styleUrls: ['./catagory.component.css'],
  standalone: true,
  imports: [CommonModule, KeysPipe]
})
export class CatagoryComponent implements OnInit {
  catagories: any[] = [];
  constructor(private catagoryService: CategoryService) {
    
   }
  async getCatagories() {
    this.catagories = await this.catagoryService.getCategories()
  }
  async ngOnInit() {
    await this.getCatagories();
  }
}
