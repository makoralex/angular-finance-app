export type TransactionType = 'доход' | 'расход';

export interface Transaction {
    id: number;
    type: TransactionType;
    category: string;
    amount: number;
    date: string;
    comment?: string;
}