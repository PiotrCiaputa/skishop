import { Component, inject } from '@angular/core';
import { ShopService } from '../../../core/shop.service';
import { MatDivider } from '@angular/material/divider';
import { MatSelectionList, MatListOption } from '@angular/material/list';

@Component({
  imports: [MatDivider, MatSelectionList, MatListOption],
  selector: 'app-filters-dialog',
  styleUrl: './filters-dialog.css',
  templateUrl: './filters-dialog.html',
})
export class FiltersDialog {
  protected shopService = inject(ShopService);
}
