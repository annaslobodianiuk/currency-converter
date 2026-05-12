import { Currency } from '../models/Currency';

export function convertCurrency(
    amount: number,
    fromCode: string,
    toCode: string,
    currencies: Currency[]
): number | null {
    if (isNaN(amount) || amount <= 0) {
        return null;
    }

    if (fromCode === toCode) {
        return amount;
    }

    const findCurrency = (code: string) =>
        currencies.find((currency) => currency.code === code);

    const fromCurrency = findCurrency(fromCode);
    const toCurrency = findCurrency(toCode);

    if (fromCode === 'UAH' && toCurrency) {
        return amount / toCurrency.rateToUAH;
    }

    if (toCode === 'UAH' && fromCurrency) {
        return amount * fromCurrency.rateToUAH;
    }

    if (fromCurrency && toCurrency) {
        const amountInUAH = amount * fromCurrency.rateToUAH;
        return amountInUAH / toCurrency.rateToUAH;
    }

    return null;
}