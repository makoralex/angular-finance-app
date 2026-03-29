import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { TuiRingChartModule } from '@taiga-ui/addon-charts';
import { TransactionFacade } from 'src/app/services/transaction-facade/transaction-facade';
import { tuiSum } from '@taiga-ui/cdk';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule, TuiRingChartModule],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css',
})
export class Statistics {
  private readonly facade = inject(TransactionFacade);

  incomeIndex = NaN;
  expenseIndex = NaN;
  
  readonly incomeData = computed(() => {
    const map = new Map<string, number>();

    this.facade.transactions()
      .filter(t => t.type === 'доход')
      .forEach(t => {
        map.set(t.category, (map.get(t.category) || 0) + t.amount);
      });

    return {
      labels: Array.from(map.keys()),
      values: Array.from(map.values()),
    };
  });

  readonly expenseData = computed(() => {
    const map = new Map<string, number>();

    this.facade.transactions()
      .filter(t => t.type === 'расход')
      .forEach(t => {
        map.set(t.category, (map.get(t.category) || 0) + t.amount);
      });

    return {
      labels: Array.from(map.keys()),
      values: Array.from(map.values()),
    };
  });

  get totalIncome() {
    return tuiSum(...this.incomeData().values);
  }

  get totalExpense() {
    return tuiSum(...this.expenseData().values);
  }

  get incomeLabel() {
    const i = this.incomeIndex;
    return Number.isNaN(i) ? 'всего доходов' : this.incomeData().labels[i];
  }

  get incomeSum() {
    const i = this.incomeIndex;
    return Number.isNaN(i)
      ? this.totalIncome
      : this.incomeData().values[i];
  }

  get expenseLabel() {
    const i = this.expenseIndex;
    return Number.isNaN(i) ? 'всего расходов' : this.expenseData().labels[i];
  }

  get expenseSum() {
    const i = this.expenseIndex;
    return Number.isNaN(i)
      ? this.totalExpense
      : this.expenseData().values[i];
  }
}
