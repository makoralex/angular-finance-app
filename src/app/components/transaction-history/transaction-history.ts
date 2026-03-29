import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TransactionAmountPipe } from 'src/app/pipes/transaction-amount-pipe';
import { TransactionFacade } from 'src/app/services/transaction-facade/transaction-facade';

@Component({
  selector: 'app-transaction-history',
  imports: [CommonModule, TransactionAmountPipe],
  templateUrl: './transaction-history.html',
  styleUrl: './transaction-history.css',
})
export class TransactionHistory {
  private readonly facade = inject(TransactionFacade);

  get transactions() {
    return [...this.facade.transactions()].sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }
}