import { Directive, inject, Input, OnChanges } from '@angular/core';
import { AbstractControl, NgControl, Validators } from '@angular/forms';

@Directive({
  selector: '[appCommentValidate]',
  standalone: true,
})
export class CommentValidate implements OnChanges {

  @Input() appCommentValidate = false;
  private readonly controlDir = inject(NgControl);

  ngOnChanges() {
    const control = this.controlDir.control as AbstractControl;

    if (!control) return;
    if (this.appCommentValidate) {
      control.setValidators([
        Validators.required,
        Validators.maxLength(100),
      ]);
    } else {
      control.clearValidators();
    }

    control.updateValueAndValidity();
  }
}