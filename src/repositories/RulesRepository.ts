import {
    getRuleById,
    getRulesList,
    saveRulesList,
    deleteRuleById,
} from '../storage/rulesStorage';
import {
    fetchRulesFromApi,
    fetchRuleByIdFromApi,
    deleteRuleFromApi,
} from '../api/rulesApi';
import { ConversionRule } from '../models/ConversionRule';

export class RulesRepository {
    async getAll(): Promise<ConversionRule[]> {
        const localRules = await getRulesList();

        if (localRules.length > 0) {
            this.refreshFromApi().catch(() => {});
            return localRules;
        }

        const apiRules = await fetchRulesFromApi();
        await saveRulesList(apiRules);
        return apiRules;
    }

    async getById(id: number): Promise<ConversionRule | null> {
        const localRule = await getRuleById(id);
        if (localRule) {
            return localRule;
        }

        const apiRule = await fetchRuleByIdFromApi(id);
        if (apiRule) {
            const all = await getRulesList();
            await saveRulesList([...all, apiRule]);
        }

        return apiRule;
    }

    async delete(id: number): Promise<void> {
        await deleteRuleById(id);

        try {
            await deleteRuleFromApi(id);
        } catch (e) {
            // локально вже видалили; для mix/offline-first тут можна було б ставити syncStatus
        }
    }

    async refreshFromApi(): Promise<void> {
        const apiRules = await fetchRulesFromApi();
        await saveRulesList(apiRules);
    }
}