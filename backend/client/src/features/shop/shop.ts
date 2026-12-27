import { Component, inject } from '@angular/core';
import { ShopService } from '../../core/shop.service';
import { ProductItem } from './product-item/product-item';
import { MatDialog } from '@angular/material/dialog';
import { FiltersDialog } from './filters-dialog/filters-dialog';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [ProductItem, MatButton, MatIcon],
  selector: 'app-shop',
  styleUrl: './shop.css',
  templateUrl: './shop.html',
})
export class Shop {
  protected shopService = inject(ShopService);
  private dialogService = inject(MatDialog);

  openFiltersDialog(){
    const dialogRef = this.dialogService.open(FiltersDialog, {
      width: '500px',
      height: '500px'
    })
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.shopService.selectedBrands.set(result.selectedBrands);
        this.shopService.selectedTypes.set(result.selectedTypes);
      }
    })
  }
}
