import { NgModule, provideBrowserGlobalErrorListeners, LOCALE_ID } from '@angular/core';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ObMasterLayoutModule, ObButtonModule, provideObliqueConfiguration, ObHttpApiInterceptor, ObExternalLinkModule } from '@oblique/oblique';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { registerLocaleData } from '@angular/common';
import localeDECH from '@angular/common/locales/de-CH';
import localeFRCH from '@angular/common/locales/fr-CH';
import localeITCH from '@angular/common/locales/it-CH';
import { TranslateModule } from '@ngx-translate/core';
import { provideHttpClient, HTTP_INTERCEPTORS, withInterceptorsFromDi } from '@angular/common/http';
import { Home } from './home/home';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

registerLocaleData(localeDECH);
registerLocaleData(localeFRCH);
registerLocaleData(localeITCH);

@NgModule({
  declarations: [
    App,
    Home
  ],
  imports: [
    AppRoutingModule,
    ObMasterLayoutModule,
    BrowserAnimationsModule,
    ObButtonModule,
    TranslateModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    ObExternalLinkModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    {provide: LOCALE_ID, useValue: 'de-CH'},
    provideObliqueConfiguration({accessibilityStatement: {
			applicationName: 'testpage',
			conformity: 'none',
			createdOn: new Date('2025-09-29'),
			applicationOperator: 'Swiss Federal Office of Energy',
			contact: [{email: 'digitalisierung@bfe.admin.ch'}, {phone: '+41 78 608 80 67'}]
		}, hasLanguageInUrl: true}),
    {provide: HTTP_INTERCEPTORS, useClass: ObHttpApiInterceptor, multi: true},
    provideHttpClient(withInterceptorsFromDi())
  ],
  bootstrap: [App]
})
export class AppModule { }
