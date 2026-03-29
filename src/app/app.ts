import { Component } from '@angular/core';
import { CommonModule } from "@angular/common";
import { TransactionForm } from "./components/transaction-form/transaction-form";
import { TuiRootModule } from '@taiga-ui/core/components/root';
import { TuiDialogModule } from '@taiga-ui/core/components/dialog';
import { TuiAlertModule } from '@taiga-ui/core/components/alert';
import { TransactionHistory } from './components/transaction-history/transaction-history';
import { Statistics } from './components/statistics/statistics';

@Component({
  imports: [CommonModule, 
            TuiRootModule, 
            TuiDialogModule, 
            TuiAlertModule, 
            TransactionForm,
            TransactionHistory,
            Statistics
          ],
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.less',
})
export class App {
  protected title = 'todo-app';
}
