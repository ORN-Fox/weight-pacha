import { APP_INITIALIZER, NgModule } from '@angular/core';
import { HttpClient, provideHttpClient, withInterceptors, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { MatDialogModule } from '@angular/material/dialog';
import { ngxAuthInterceptor, provideNgxAuthProviders } from 'ngx-auth';
import { NgxPaginationModule } from 'ngx-pagination';
import { FullCalendarModule } from '@fullcalendar/angular';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { TranslateModule, TranslateLoader, TranslateService } from '@ngx-translate/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Services
import { AuthService } from './core/services/auth/auth.service';
import { SettingsService } from './core/services/settings/settings.service';

// Components
import { ActionButtonComponent } from './core/components/action-button/action-button.component';
import { FormErrorComponent } from './core/components/form-error/form-error.component';
import { NavbarComponent } from './core/components/navbar/navbar.component';
import { NoVaccineRageAlertComponent } from './core/components/no-vaccine-rage-alert/no-vaccine-rage-alert.component';
import { MeasureComponent } from './core/components/measure/measure.component';
import { PageTitleComponent } from './core/components/page-title/page-title.component';
import { PaginationComponent } from './core/components/pagination/pagination.component';

// Pages
import { LoginComponent } from './pages/login/login.component';
import { AccountComponent } from './pages/account/account.component';
import { AccountTabInformationsComponent } from './pages/account/tabs/account-tab-informations/account-tab-informations.component';
import { AccountTabSecurityComponent } from './pages/account/tabs/account-tab-security/account-tab-security.component';
import { CalendarComponent } from './pages/calendar/calendar.component';
import { HomeComponent } from './pages/home/home.component';
import { InformationsComponent } from './pages/informations/informations.component';
import { NotesComponent } from './pages/notes/notes.component';
import { VaccinesComponent } from './pages/vaccines/vaccines.component';
import { WeightMonitoringComponent } from './pages/weight-monitoring/weight-monitoring.component';
import { WormablesComponent } from './pages/wormables/wormables.component';
import { InvoicesComponent } from './pages/invoices/invoices.component';
import { SettingsComponent } from './pages/settings/settings.component';

// Dialogs
import { CalendarEventDialogComponent } from './pages/calendar/calendar-event-dialog/calendar-event-dialog.component';
import { InvoiceDialogComponent } from './pages/invoices/invoice-dialog/invoice-dialog.component';
import { VaccineDialogComponent } from './pages/vaccines/vaccine-dialog/vaccine-dialog.component';
import { WormableDialogComponent } from './pages/wormables/wormable-dialog/wormable-dialog.component';
import { firstValueFrom, of, switchMap } from 'rxjs';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

function initializeAppFactory(
    translate: TranslateService, 
    settings: SettingsService,
    authService: AuthService
) {
    return async () => {
        console.log('Initialisation en cours...');

        await firstValueFrom(
            authService.isAuthenticated().pipe(
                switchMap(isAuthenticated => isAuthenticated ? authService.loadCurrentUser() : of(null))
            )
        );

        const locale = settings.currentSettings.locale || 'en-US';
        translate.setDefaultLang(locale);
        return translate.use(locale).toPromise();
    };
}

@NgModule({ 
    declarations: [
        AppComponent,

        // Components
        ActionButtonComponent,
        FormErrorComponent,
        NavbarComponent,
        NoVaccineRageAlertComponent,
        MeasureComponent,
        PageTitleComponent,
        PaginationComponent,

        // Pages
        LoginComponent,
        AccountComponent,
        AccountTabInformationsComponent,
        AccountTabSecurityComponent,
        CalendarComponent,
        HomeComponent,
        InformationsComponent,
        NotesComponent,
        VaccinesComponent,
        WeightMonitoringComponent,
        WormablesComponent,
        InvoicesComponent,
        SettingsComponent,
        
        // Dialogs
        CalendarEventDialogComponent,
        InvoiceDialogComponent,
        VaccineDialogComponent,
        WormableDialogComponent
    ],
    bootstrap: [AppComponent], 
    imports: [
        BrowserModule,
        MatDialogModule,
        NgxPaginationModule,
        FullCalendarModule,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient]
            }
        }),
        AppRoutingModule
    ],
    providers: [
        provideHttpClient(withXhr(), 
            withInterceptors([
                ngxAuthInterceptor,
            ]),
            withInterceptorsFromDi()
        ),
        provideNgxAuthProviders({
            authService: AuthService,
            protectedRedirectUri: '/home',
            publicRedirectUri: '/login',
        }),
        TranslateService,
        SettingsService,
        {
            provide: APP_INITIALIZER,
            useFactory: initializeAppFactory,
            deps: [TranslateService, SettingsService, AuthService],
            multi: true
        },
    ]
})
export class AppModule { }
