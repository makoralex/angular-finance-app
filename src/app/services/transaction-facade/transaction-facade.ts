import { Injectable, signal } from '@angular/core';
import { Transaction } from 'src/app/models/transaction.interface';

const STORAGE_KEY = 'transactions';

@Injectable({
  providedIn: 'root',
})
export class TransactionFacade {
  private _transactions = signal<Transaction[]>(this.load());

  get transactions() {
    return this._transactions;
  }

  add(transaction: Transaction) {
    const updated = [...this._transactions(), transaction];
    this._transactions.set(updated);
    this.save(updated);
  }

  remove(transactionId: number) {
    const updated = this._transactions().filter(t => t.id !== transactionId);
    this._transactions.set(updated);
    this.save(updated);
  }

  private save(transactions: Transaction[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }

  private load(): Transaction[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }
}
