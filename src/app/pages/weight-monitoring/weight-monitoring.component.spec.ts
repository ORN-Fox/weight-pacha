import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { AuthService } from '@core/services/auth/auth.service';
import { DateService } from '@core/services/date/date.service';
import { LocalStorageService } from '@core/services/local-storage/local-storage.service';
import { ToastService } from '@core/services/toast/toast.service';
import { SerializerService } from '@core/services/serializer/serializer.service';
import { SettingsService } from '@core/services/settings/settings.service';

import { ActionButtonComponent } from '@core/components/action-button/action-button.component';
import { FormErrorComponent } from '@core/components/form-error/form-error.component';
import { PageTitleComponent } from '@core/components/page-title/page-title.component';
import { MeasureComponent } from '@core/components/measure/measure.component';

import { WeightMonitoringComponent } from './weight-monitoring.component';

describe('WeightMonitoringComponent', () => {
  let component: WeightMonitoringComponent;
  let fixture: ComponentFixture<WeightMonitoringComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [
        ActionButtonComponent,
        FormErrorComponent,
        PageTitleComponent,
        MeasureComponent,
        WeightMonitoringComponent
      ],
      imports: [
        ReactiveFormsModule,
        FormsModule,
        TranslateModule.forRoot({})
      ],
      providers: [
        DateService,
        LocalStorageService,
        ToastService,
        SerializerService,
        SettingsService,
        TranslateService,
        provideHttpClient(withXhr()),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: {
            selectedPetRecordValue: { id: 1 }
          }
        }
      ]
    });
    fixture = TestBed.createComponent(WeightMonitoringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
