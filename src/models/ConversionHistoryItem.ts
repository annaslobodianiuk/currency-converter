// Модель запису історії конвертації, яка зберігає результат однієї операції.
export class ConversionHistoryItem {
    id: number;
    fromCode: string;
    toCode: string;
    amount: number;
    result: number;
    isSuccessful: boolean;
    createdAt: Date;

    constructor(
        id: number,
        fromCode: string,
        toCode: string,
        amount: number,
        result: number,
        isSuccessful: boolean,
        createdAt: Date
    ) {
        this.id = id;
        this.fromCode = fromCode;
        this.toCode = toCode;
        this.amount = amount;
        this.result = result;
        this.isSuccessful = isSuccessful;
        this.createdAt = createdAt;
    }
}