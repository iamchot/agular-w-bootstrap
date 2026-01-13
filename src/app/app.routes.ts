import { Routes } from '@angular/router';
import { SearchComponent } from '../manage-item/search/search-component';
import { DetailComponent } from '../manage-item/detail/detail.component';

export const routes: Routes = [
  { path: 'search', component: SearchComponent },
  { path: 'detail', component: DetailComponent },
  { path: '', redirectTo: 'search', pathMatch: 'full' },
];
