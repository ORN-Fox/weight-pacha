import { Component, EventEmitter, inject, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';

import { AuthService } from '@core/services/auth/auth.service';
import { SettingsService } from '@core/services/settings/settings.service';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class PaginationComponent implements OnInit {

  readonly authService = inject(AuthService);
  readonly settingsService = inject(SettingsService);

  @Input() page: number;

  @Output() pageChange: EventEmitter<number> = new EventEmitter<number>();
  @Output() itemsPerPageChange: EventEmitter<number> = new EventEmitter<number>();

  itemsPerPages: number[] = [10, 25, 50];
  itemsPerPage: number;

  settingsServiceSub: Subscription;

  constructor() {}

  ngOnInit() {
    this.settingsServiceSub = this.settingsService.settings$.subscribe((settings) => {
      this.itemsPerPage = settings.itemsPerPage ?? this.itemsPerPages[0];
      this.onItemsPerPageChange(this.itemsPerPage);
    });

    this.onPageChange(this.page);
  }
  
  ngOnDestroy() {
    this.settingsServiceSub?.unsubscribe();
  }

  onPageChange(page: number = 1) {
    this.page = page;
    this.pageChange.emit(page);
  }

  onItemsPerPageChange(itemsPerPage: number = this.itemsPerPages[0]) {
    this.itemsPerPage = itemsPerPage;
    this.itemsPerPageChange.emit(itemsPerPage);
    this.onPageChange(1);

    if (itemsPerPage != this.settingsService.currentSettings.itemsPerPage) {
      this.settingsService.updateSettings(this.authService.userValue.id, { itemsPerPage: itemsPerPage });
    }
  }

}
