// Модель валюти, яка описує основну інформацію про валюту для конвертації.
export class Currency {
    id: number;
    code: string;
    name: string;
    rateToUAH: number;
    isPopular: boolean;
    updatedAt: Date;

    constructor(
        id: number,
        code: string,
        name: string,
        rateToUAH: number,
        isPopular: boolean,
        updatedAt: Date
    ) {
        this.id = id;
        this.code = code;
        this.name = name;
        this.rateToUAH = rateToUAH;
        this.isPopular = isPopular;
        this.updatedAt = updatedAt;
    }
}