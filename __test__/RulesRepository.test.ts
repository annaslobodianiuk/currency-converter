import { RulesRepository } from '../src/repositories/RulesRepository';
import { ConversionRule } from '../src/models/ConversionRule';

jest.mock('../src/storage/rulesStorage', () => ({
    getRulesList: jest.fn(),
    getRuleById: jest.fn(),
    saveRulesList: jest.fn(),
    deleteRuleById: jest.fn(),
}));

jest.mock('../src/api/rulesApi', () => ({
    fetchRulesFromApi: jest.fn(),
    fetchRuleByIdFromApi: jest.fn(),
    deleteRuleFromApi: jest.fn(),
}));

import {
    getRulesList,
    getRuleById,
    saveRulesList,
    deleteRuleById,
} from '../src/storage/rulesStorage';
import {
    fetchRulesFromApi,
    fetchRuleByIdFromApi,
    deleteRuleFromApi,
} from '../src/api/rulesApi';

describe('RulesRepository', () => {
    const repository = new RulesRepository();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('повертає локальні правила, якщо вони є', async () => {
        const localRules = [
            new ConversionRule(1, 'Local Rule', 10, 1.5, true, new Date(), 'synced'),
        ];

        (getRulesList as jest.Mock).mockResolvedValue(localRules);

        const result = await repository.getAll();

        expect(result).toEqual(localRules);
    });

    test('отримує правила з API, якщо локально їх немає', async () => {
        const apiRules = [
            new ConversionRule(2, 'API Rule', 20, 2.0, true, new Date(), 'synced'),
        ];

        (getRulesList as jest.Mock).mockResolvedValue([]);
        (fetchRulesFromApi as jest.Mock).mockResolvedValue(apiRules);

        const result = await repository.getAll();

        expect(fetchRulesFromApi).toHaveBeenCalled();
        expect(saveRulesList).toHaveBeenCalledWith(apiRules);
        expect(result).toEqual(apiRules);
    });

    test('отримує правило за id з локального сховища', async () => {
        const rule = new ConversionRule(1, 'Rule', 10, 1.5, true, new Date(), 'synced');

        (getRuleById as jest.Mock).mockResolvedValue(rule);

        const result = await repository.getById(1);

        expect(result).toEqual(rule);
    });

    test('видаляє правило локально і через API', async () => {
        (deleteRuleById as jest.Mock).mockResolvedValue(undefined);
        (deleteRuleFromApi as jest.Mock).mockResolvedValue(true);

        await repository.delete(1);

        expect(deleteRuleById).toHaveBeenCalledWith(1);
        expect(deleteRuleFromApi).toHaveBeenCalledWith(1);
    });
});