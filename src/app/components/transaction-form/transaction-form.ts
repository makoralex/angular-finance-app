import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Transaction } from 'src/app/models/transaction.interface';
import { TransactionFacade } from 'src/app/services/transaction-facade/transaction-facade';
import { TuiSelectModule } from '@taiga-ui/kit/components/select';
import { TuiInputModule } from '@taiga-ui/kit/components/input';
import { TuiButtonModule } from '@taiga-ui/core/components/button';
import { TuiDataListWrapperModule } from '@taiga-ui/kit/components/data-list-wrapper';
import { TuiInputNumberModule } from '@taiga-ui/kit/components/input-number';
import { TuiTextareaModule } from '@taiga-ui/kit/components/textarea';
import { TuiInputDateModule } from '@taiga-ui/kit/components/input-date';
import { CommentValidate } from 'src/app/directives/comment-validate';
import { futureDateValidator } from 'src/app/validators/future-date.validator';
import { TuiDay } from '@taiga-ui/cdk';
import { TuiRadioBlockModule } from '@taiga-ui/kit';

@Component({
  selector: 'app-transaction-form',
  imports: [CommonModule, 
            ReactiveFormsModule, 
            TuiSelectModule, 
            TuiInputModule, 
            TuiButtonModule, 
            TuiDataListWrapperModule, 
            TuiInputNumberModule, 
            TuiTextareaModule,
            TuiInputDateModule,
            CommentValidate,
            TuiRadioBlockModule
          ],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css',
})

export class TransactionForm {
  private readonly facade = inject(TransactionFacade);
  readonly incomeCategories = ['зарплата', 'подарок', 'премия', 'инвестиция', 'фриланс'];
  readonly expenseCategories = ['еда', 'транспорт', 'проживание', 'кафе', 'хобби и развлечения', 'здоровье'];
    
  readonly form = new FormGroup({
    type: new FormControl<'доход' | 'расход' | null>(null, {
      validators: [Validators.required]
    }),

    category: new FormControl<string | null>(null, {
      validators: [Validators.required]
    }),

    amount: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(0), Validators.max(10000000)]
    }),

    date: new FormControl<TuiDay | null>(null, {
      validators: [Validators.required, futureDateValidator]
    }),

    addComment: new FormControl(false),
    comment: new FormControl<string | null>(null),
  });

  get categories() {
    const type = this.form.value.type;
    return type === 'доход' ? this.incomeCategories : this.expenseCategories;
  }

  constructor() {
    this.form.controls.category.disable();
    this.form.controls.type.valueChanges.subscribe(() => {
      const category = this.form.controls.category;

      category.setValue(null);
      category.markAsPristine();
      category.markAsUntouched();

      if (this.form.value.type) {
        category.enable();
      } else {
        category.disable();
      }
    });

    this.form.controls.addComment.valueChanges.subscribe((add) => {
      const commentControl = this.form.controls.comment;
      if (add) {
        commentControl.setValidators([Validators.required, Validators.maxLength(100)]);
      } else {
        commentControl.clearValidators();
        commentControl.setValue(null);
      }
      commentControl.updateValueAndValidity();
    });
  }

  submit() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return
    }
  
  const formValue = this.form.value;

  let dateString = '';
  if (formValue.date) {
    const year = formValue.date.year;
    const month = String(formValue.date.month + 1).padStart(2, '0');
    const day = String(formValue.date.day).padStart(2, '0');
    dateString = `${year}-${month}-${day}`;
  }

  const transaction = {
    id: Date.now(),
    type: formValue.type,
    category: formValue.category,
    amount: formValue.amount,
    date: dateString,
    comment: formValue.addComment ? formValue.comment : undefined
  } as Transaction;

  console.log(transaction);

  this.facade.add(transaction);
  this.form.reset({
    type: null,
    addComment: false
  });
}

  getError(controlName: string): string {
    const control = this.form.get(controlName);

    if (!control || !control.errors || !control.touched) return '';

    if (control.errors['required']) {
      return 'заполните это поле!';
    }

    if (control.errors['min']) {
      return 'введите неотрицательное число';
    }

    if (control.errors['max']) {
      return 'слишком большое значение... откуда, признавайтесь???';
    }

    if (control.errors['maxlength']) {
      return 'максимум 100 символов :(';
    }

    if (control.errors['futureDate']) {
      return 'нельзя выбрать дату из будущего!';
    }

    return 'ошибка поля';
  }
}
