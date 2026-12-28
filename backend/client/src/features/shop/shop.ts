import { Component, inject } from '@angular/core';
import { ShopService } from '../../core/shop.service';
import { ProductItem } from './product-item/product-item';
import { MatDialog } from '@angular/material/dialog';
import { FiltersDialog } from './filters-dialog/filters-dialog';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenuTrigger, MatMenu } from '@angular/material/menu';
import { MatSelectionList, MatListOption, MatSelectionListChange } from '@angular/material/list';
import { MatPaginator, PageEvent } from '@angular/material/paginator';

@Component({
  imports: [
    ProductItem,
    MatButton,
    MatIcon,
    MatMenuTrigger,
    MatMenu,
    MatSelectionList,
    MatListOption,
    MatPaginator
  ],
  selector: 'app-shop',
  styleUrl: './shop.css',
  templateUrl: './shop.html',
})
export class Shop {
  protected shopService = inject(ShopService);
  private dialogService = inject(MatDialog);
  protected sortOptions = [
    {name: 'Alphabetical', value: 'name'},
    {name: 'Price: Low-High', value: 'priceAsc'},
    {name: 'Price: High-Low', value: 'priceDesc'}
  ];

  protected pageSizeOptions = [5, 10, 15, 20];

  onPaginationEvent(event: PageEvent) {
    this.shopService.shopParams.update(current => ({
      ...current,
      pageNumber: event.pageIndex + 1,
      pageSize: event.pageSize
    }))
  }

  onSortChange(event: MatSelectionListChange) {
    const selectedOption = event.options[0];
    if (selectedOption) {
      this.shopService.shopParams.update(current => ({
        ...current,
        pageNumber: 1,
        sort: selectedOption.value
      }));
    }
  }

  openFiltersDialog(){
    const dialogRef = this.dialogService.open(FiltersDialog, {
      width: '500px',
      height: '500px'
    })
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.shopService.shopParams.update(current => ({
          ...current,
          pageNumber: 1,
          brands: result.selectedBrands
        }));
        this.shopService.shopParams.update(current => ({
          ...current,
          pageNumber: 1,
          types: result.selectedTypes
        }));
      }
    })
  }
}
