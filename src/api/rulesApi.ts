import { ConversionRule } from '../models/ConversionRule';

function delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

let counter = 4;

/*
REST API contract:

GET /rules
Повертає: список правил
GET /rules/:id
DELETE /rules/:id
*/

export async function fetchRulesFromApi(): Promise<ConversionRule[]> {
    await delay(700);

    const randomFee = () => Number((Math.random() * 2 + 0.5).toFixed(2));

    const baseRules: ConversionRule[] = [
        new ConversionRule(
            1,
            'Стандартне правило USD → UAH',
            10,
            randomFee(),
            true,
            new Date(),
            'synced'
        ),
        new ConversionRule(
            2,
            'Пільгове правило EUR → UAH',
            20,
            randomFee(),
            true,
            new Date(),
            'synced'
        ),
        new ConversionRule(
            3,
            'Архівне правило PLN → UAH',
            5,
            randomFee(),
            false,
            new Date(),
            'synced'
        ),
    ];

    // іноді додаємо нове правило
    if (Math.random() > 0.5) {
        baseRules.push(
            new ConversionRule(
                counter++,
                `Нове правило #${counter}`,
                Math.floor(Math.random() * 50),
                randomFee(),
                true,
                new Date(),
                'synced'
            )
        );
    }

    return baseRules;
}

export async function fetchRuleByIdFromApi(id: number) {
    await delay(300);
    return null;
}

export async function deleteRuleFromApi(id: number) {
    await delay(300);
    return true;
}