import { Component, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ItemService } from '../../item.service';
import { FormBuilder } from '@angular/forms';
import { Validators } from '@angular/forms';
import { Item } from '../../item.service';

@Component({
  selector: 'item-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss'],
  imports: [ReactiveFormsModule],
  standalone: true,
})
export class DetailComponent implements OnInit {
  form: FormGroup;
  isEditMode: boolean = false;
  errorMessage: string = '';
  showToast: boolean = false;
  toastType: string = 'danger';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private itemService: ItemService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      itemId: ['', [Validators.required]],
      itemName: ['', [Validators.required]],
      itemPrice: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      if (params['itemId']) {
        const itemId = +params['itemId'];
        this.itemService.getItemById(itemId).subscribe((item) => {
          if (item) {
            this.form.patchValue({
              itemId: item.itemId,
              itemName: item.itemName,
              itemPrice: item.itemPrice,
            });
            this.isEditMode = true;
            this.form.get('itemId')?.disable();
          }
        });
      }
    });
  }

  saveItem() {
    this.form.markAsTouched();
    if (this.form.valid) {
      const item: Item = this.form.getRawValue();
      this.itemService.saveItem(item, this.isEditMode).subscribe({
        next: () => {
          this.router.navigate(['/search']);
        },
        error: (err) => {
          this.showMessage('Error saving item: ' + err, 'danger');
        },
      });
    } else {
      this.showMessage('Please correct the validation errors', 'danger');
    }
  }

  showMessage(message: string, type: string = 'danger') {
    this.errorMessage = message;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}
