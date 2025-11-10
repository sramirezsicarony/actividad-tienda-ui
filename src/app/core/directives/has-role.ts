import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Auth } from '../services/auth';


@Directive({ selector: '[appHasRole]' })
export class HasRole {
  private roles: string[] = [];

  constructor(
    private tpl: TemplateRef<any>,
    private vcr: ViewContainerRef,
    private auth: Auth
  ) {}

  @Input() set appHasRole(role: string) {
    this.vcr.clear();
    this.roles = this.auth.getRoles();
    if (this.roles.includes(role)) {
      this.vcr.createEmbeddedView(this.tpl);
    }
  }

}
