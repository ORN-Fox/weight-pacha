import { Component, inject, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { catchError, Subscription, tap, throwError } from 'rxjs';

import { ApiService } from '@core/services/api/api.service';
import { AuthService } from '@core/services/auth/auth.service';
import { SettingsService } from '@core/services/settings/settings.service';
import { ToastService } from '@core/services/toast/toast.service';
import { TranslateService } from '@ngx-translate/core';

import { PetRecord } from '@core/models/pet-record/pet-record.model';
import { User } from '@core/models/user/user.model';

@Component({
  selector: 'app-account-tab-informations',
  templateUrl: './account-tab-informations.component.html',
  styleUrl: './account-tab-informations.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class AccountTabInformationsComponent implements OnDestroy {

  readonly apiService = inject(ApiService);
  readonly authService = inject(AuthService);
  readonly settingsService = inject(SettingsService);
  readonly toastService = inject(ToastService);
  readonly translateService = inject(TranslateService);

  archiveOrRestorePetRecordSub: Subscription;

  user: User;

  dateTimeFormat: string;

  constructor() {
    this.user = this.authService.userValue;

    this.settingsService.settings$.subscribe(() => {
      this.dateTimeFormat = this.translateService.instant('commons.dateFormats.dateTime');
    });
  }

  ngOnDestroy() {
    this.archiveOrRestorePetRecordSub?.unsubscribe();
  }

  restorePetRecord(petRecord: PetRecord) {
    this.archiveOrRestorePetRecord(false, petRecord);
  }

  archivePetRecord(petRecord: PetRecord) {
    this.archiveOrRestorePetRecord(true, petRecord);
  }

  private archiveOrRestorePetRecord(archive: boolean, petRecord: PetRecord) {
    this.toastService.showConfirm().then((result: { isConfirmed: boolean; }) => {
      if (result.isConfirmed && petRecord) {
        const action = archive ? 'archive' : 'restore';
        this.archiveOrRestorePetRecordSub = this.apiService.put(`/pet-record/${ petRecord.id }/${ action }`, petRecord).pipe(
          tap(() => {
            // TODO handle loading animation and pet record achive display
          }),
          catchError((error) => {
            this.toastService.showToast('error', this.translateService.instant(`commons.toast.error.${ action }`));
            console.error(`Unable to ${ action } pet record`, error);
            return throwError(() => error);
          }),
        ).subscribe();
      }
    });
  }

}
