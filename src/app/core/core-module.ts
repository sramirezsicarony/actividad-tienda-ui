import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { JwtInterceptor } from './interceptors/jwt-interceptor';
import { HasRole } from './directives/has-role';
import { Translate } from './i18n/translate/translate';


@NgModule({
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
  ],
  declarations: [
    HasRole,
    Translate
  ],
  imports: [
    CommonModule
  ]
})
export class CoreModule { }
