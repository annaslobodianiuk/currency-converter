// Модель правила конвертації, яка описує обмеження, комісію, доступність і стан синхронізації.
export class ConversionRule {
    id: number;
    title: string;
    minAmount: number;
    feePercent: number;
    isActive: boolean;
    createdAt: Date;
    syncStatus: 'pending' | 'synced' | 'error';

    constructor(
        id: number,
        title: string,
        minAmount: number,
        feePercent: number,
        isActive: boolean,
        createdAt: Date,
        syncStatus: 'pending' | 'synced' | 'error' = 'synced'
    ) {
        this.id = id;
        this.title = title;
        this.minAmount = minAmount;
        this.feePercent = feePercent;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.syncStatus = syncStatus;
    }
}