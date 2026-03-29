import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'transactionAmount',
  standalone: true
})
export class TransactionAmountPipe implements PipeTransform {
  transform(amount: number, type: string): string {
    const sign = type === 'доход' ? '+' : '-';
  
  const formattedAmount = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);

  return `${sign} ${formattedAmount} ₽`;
  }
}
