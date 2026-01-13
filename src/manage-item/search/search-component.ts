import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ItemService, Item } from '../../item.service';
import { Router } from '@angular/router';

@Component({
  selector: 'item-search',
  templateUrl: './search-component.html',
  styleUrls: ['./search-component.scss'],
  standalone: true,
  imports: [FormsModule, CommonModule],
})
export class SearchComponent implements OnInit {
  protected searchTerm: string = '';
  items: Item[] = [];

  constructor(private itemService: ItemService, private router: Router) {}
  ngOnInit() {
    this.serch();
  }

  serch() {
    this.itemService.getItems(this.searchTerm).subscribe((items) => {
      this.items = items;
    });
  }

  add() {
    this.router.navigate(['/detail']);
  }

  edit(item: Item) {
    this.router.navigate(['/detail'], { queryParams: { itemId: item.itemId } });
  }
}
