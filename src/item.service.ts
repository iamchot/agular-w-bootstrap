import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

export interface Item {
  itemId: number;
  itemName: string;
  itemPrice: number;
}

@Injectable({
  providedIn: 'root',
})
export class ItemService {
  private items: Item[] = [
    { itemId: 1, itemName: 'Item 1', itemPrice: 100 },
    { itemId: 2, itemName: 'Item 2', itemPrice: 200 },
    { itemId: 3, itemName: 'Item 3', itemPrice: 300 },
  ];

  getItems(searchTerm: string): Observable<Item[]> {
    let filteredItems = this.items;
    if (searchTerm) {
      filteredItems = this.items.filter((i) =>
        i.itemName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return of(filteredItems);
  }

  getItemById(itemId: number): Observable<Item | undefined> {
    const item = this.items.find((i) => i.itemId === itemId);
    return of(item);
  }

  saveItem(item: Item, isEditMode: boolean): Observable<Item> {
    let foundItem = this.items.find((i) => i.itemId === item.itemId);
    if (foundItem && isEditMode) {
      foundItem.itemName = item.itemName;
      foundItem.itemPrice = item.itemPrice;
    } else if (!foundItem) {
      this.items.push(item);
    } else {
      return throwError(() => {
        return new Error('cannot add item. Item with same ID already exists');
      });
    }
    return of(item);
  }
}
