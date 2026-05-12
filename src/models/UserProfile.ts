// Модель профілю користувача, який зберігає особисті налаштування застосунку.
export class UserProfile {
    id: number;
    name: string;
    role: string;
    favoriteCurrency: string;
    notificationsEnabled: boolean;
    updatedAt: Date;

    constructor(
        id: number,
        name: string,
        role: string,
        favoriteCurrency: string,
        notificationsEnabled: boolean,
        updatedAt: Date
    ) {
        this.id = id;
        this.name = name;
        this.role = role;
        this.favoriteCurrency = favoriteCurrency;
        this.notificationsEnabled = notificationsEnabled;
        this.updatedAt = updatedAt;
    }
}