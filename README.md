# Currency Converter

Це мій мобільний застосунок для лабораторної роботи. Тема застосунку - конвертер валют з історією операцій, правилами конвертації, live-оновленням курсів через WebSocket та входом через біометрію.

## Технології

- React Native + Expo
- TypeScript
- React Navigation
- AsyncStorage для локального сховища
- Expo Local Authentication для біометрії
- Jest + React Native Testing Library для тестів

## Як запустити

```bash
npm install
npm run start
```

Після запуску Expo можна відкрити застосунок на Android.

Для тестів:

```bash
npm test
```

## Загальна структура

Основний код знаходиться у папці `src`.

| Папка | Що містить |
| --- | --- |
| `src/models` | Моделі основних сутностей |
| `src/screens` | Екрани застосунку |
| `src/navigation` | Налаштування tab та stack навігації |
| `src/context` | React Context для стану застосунку |
| `src/storage` | Робота з AsyncStorage |
| `src/api` | API-шар та моки серверних запитів |
| `src/repositories` | Repository, який об'єднує API і локальне сховище |
| `src/socket` | WebSocket manager та fake socket |
| `src/realtime` | Типи real-time подій |
| `src/services` | Біометричний менеджер і mock-менеджер |
| `src/utils` | Допоміжна логіка, наприклад конвертація валют |
| `__test__` | Автоматизовані тести |

## Моделі даних

У застосунку є декілька ключових сутностей. Вони реалізовані як TypeScript-класи з полями різних типів та конструкторами.

### `Currency`

Файл: `src/models/Currency.ts`

Це модель валюти. Вона описує валюту, її код і курс до гривні.

Поля:

- `id: number`
- `code: string`
- `name: string`
- `rateToUAH: number`
- `isPopular: boolean`
- `updatedAt: Date`

### `ConversionRule`

Файл: `src/models/ConversionRule.ts`

Це модель правила конвертації. Вона потрібна для списку правил, деталей правила і синхронізації з сервером.

Поля:

- `id: number`
- `title: string`
- `minAmount: number`
- `feePercent: number`
- `isActive: boolean`
- `createdAt: Date`
- `syncStatus: 'pending' | 'synced' | 'error'`

Поле `syncStatus` додано, бо для застосунку обрана змішана/offline-first логіка для частини даних: локальні дані можуть існувати без інтернету, а потім синхронізуватися.

### `ConversionHistoryItem`

Файл: `src/models/ConversionHistoryItem.ts`

Це модель одного запису історії конвертації.

Поля:

- `id: number`
- `fromCode: string`
- `toCode: string`
- `amount: number`
- `result: number`
- `isSuccessful: boolean`
- `createdAt: Date`

### `UserProfile`

Файл: `src/models/UserProfile.ts`

Це модель профілю користувача і його персональних налаштувань.

Поля:

- `id: number`
- `name: string`
- `role: string`
- `favoriteCurrency: string`
- `notificationsEnabled: boolean`
- `updatedAt: Date`

## Навігація

Навігація реалізована через React Navigation.

У `src/App.tsx` спочатку відкривається `LoginScreen`. Якщо користувач входить через пароль або біометрію, відкривається основний застосунок.

Основна навігація:

- `MainTabNavigator` - нижня панель вкладок.
- `RulesStackNavigator` - вкладений stack для списку правил і деталей правила.

Вкладки:

- `Converter` - конвертер валют.
- `Rules` - список правил конвертації.
- `LiveRates` - live-курси з WebSocket.
- `SocketEvents` - журнал WebSocket-подій.
- `Security` - налаштування біометрії.
- `Profile` - профіль користувача.

Окремо у root stack є екран `History`, на який можна перейти з конвертера.

## Екрани застосунку

### `LoginScreen`

Екран входу. Є два способи входу:

- пароль `1234`;
- біометрична автентифікація.

Також на екрані можна перемкнути режим біометрії між `REAL` і `MOCK`. Mock потрібен для тестування на емуляторі або пристрої без налаштованого датчика.

### `ConverterScreen`

Головний екран конвертації. Користувач вводить суму, вибирає валюту "з" і "в", після чого отримує результат. Після успішної конвертації створюється об'єкт `ConversionHistoryItem` і зберігається в історію.

Курси для доступних валют беруться з `RatesContext`, який отримує дані через API-шар.

### `HistoryScreen`

Екран списку історії. Він показує колекцію об'єктів `ConversionHistoryItem` з локального сховища. Також можна видалити запис, і він одразу зникає зі списку.

### `RulesListScreen`

Екран списку правил конвертації. Дані беруться не з тексту в інтерфейсі, а з об'єктів `ConversionRule`, які завантажуються через `RulesRepository`.

На екрані можна:

- переглянути список правил;
- оновити правила з mock API;
- перейти на деталі правила;
- видалити правило.

### `RuleDetailsScreen`

Екран детальної інформації про одне правило. Він отримує `ruleId` через navigation params і завантажує відповідний об'єкт через `getRule`.

### `LiveRatesScreen`

Екран live-курсів. Він показує стан WebSocket-з'єднання і список курсів, які приходять з fake WebSocket. UI оновлюється автоматично без ручного перезавантаження.

Також є кнопки:

- надіслати `ping`;
- імітувати розрив з'єднання.

### `SocketEventsScreen`

Екран журналу WebSocket-подій. Тут видно всі отримані події від socket-каналу.

### `SecurityScreen`

Екран налаштувань безпеки. На ньому можна:

- побачити тип датчика: `FINGERPRINT`, `FACE_ID`, `UNKNOWN` або `NONE`;
- побачити доступність біометрії;
- увімкнути або вимкнути біометричний вхід тумблером;
- повторно перевірити датчик.

Вибір користувача зберігається в AsyncStorage і не губиться після перезапуску.

### `ProfileScreen`

Екран профілю користувача. Можна змінити ім'я, роль, улюблену валюту і стан сповіщень. Дані зберігаються локально.

## Локальне сховище

Для збереження даних використано `@react-native-async-storage/async-storage`.

Ключі сховища винесені в `src/storage/storageKeys.ts`:

- `app_profile`
- `app_history`
- `app_rates_cache`
- `app_rules`

### Що зберігається

| Сутність | Файл сховища | Операції |
| --- | --- | --- |
| `ConversionRule` | `rulesStorage.ts` | save list, read list, read one, save one, delete |
| `ConversionHistoryItem` | `historyStorage.ts` | save list, read list, read one, add, delete, clear |
| `UserProfile` | `profileStorage.ts` | save, read, delete |
| Налаштування біометрії | `biometricSettings.ts` | save enabled, read enabled |
| Кеш курсів | `ratesApi.ts` | save cache, read cache |

При збереженні дат об'єкти `Date` перетворюються в ISO-рядки, а при зчитуванні знову створюються як `new Date(...)`.

## API-шар

Сервер для лабораторної не обов'язково має існувати, тому частина API реалізована як mock із затримкою.

### REST API contract для правил

Файл: `src/api/rulesApi.ts`

| Метод | Шлях | Що повертає | Поля |
| --- | --- | --- | --- |
| `GET` | `/rules` | список правил `ConversionRule[]` | параметри не потрібні |
| `GET` | `/rules/:id` | одне правило або `null` | `id` у path |
| `DELETE` | `/rules/:id` | `true`, якщо видалення виконано | `id` у path |

У коді це реалізовано функціями:

- `fetchRulesFromApi()`
- `fetchRuleByIdFromApi(id)`
- `deleteRuleFromApi(id)`

Для курсів валют використовується реальний public API НБУ:

```text
GET https://bank.gov.ua/NBUStatService/v1/statdirectory/exchangenew?json
```

Після успішного запиту потрібні валюти кешуються в AsyncStorage.

## Repository і стратегія роботи з мережею

Для правил створено `RulesRepository` у файлі `src/repositories/RulesRepository.ts`.

Він об'єднує:

- локальне сховище з `rulesStorage.ts`;
- mock API з `rulesApi.ts`.

Обрана стратегія - змішана:

- для правил використовується offline/cache-first поведінка: спочатку читаємо локальні дані, щоб екран відкрився навіть без мережі;
- якщо локальні дані є, repository у фоні пробує оновити їх з API;
- якщо локальних даних немає, repository бере дані з API і зберігає їх локально;
- для курсів валют використовується online-first з кешем: спочатку запит до API НБУ, а якщо запит не вдався, показується кеш.

Сценарій роботи `RulesRepository.getAll()`:

1. Зчитати список правил з AsyncStorage.
2. Якщо список не порожній, одразу повернути його в UI.
3. Паралельно спробувати оновити дані з API.
4. Якщо локальних правил немає, завантажити mock API і записати результат у сховище.

## Оновлення UI після змін у сховищі

Щоб UI оновлювався без перезапуску, використані React Context і `useState`.

Приклади:

- `HistoryContext` після `addHistoryItem` перечитує історію зі сховища і оновлює state.
- `HistoryContext` після видалення фільтрує state, тому запис одразу зникає.
- `RulesContext` після `removeRule` видаляє правило зі state.
- `ProfileContext` після `updateProfile` зберігає профіль і оновлює state.
- `BiometricContext` централізовано зберігає стан біометрії.
- `SocketRatesContext` оновлює live-курси і журнал подій при кожному socket-повідомленні.

## WebSocket

WebSocket-логіка знаходиться у папці `src/socket`.

Оскільки реального WebSocket-сервера немає, зроблена заглушка `FakeCurrencySocket`. Вона імітує сервер і кожні 3 секунди надсилає JSON-повідомлення з оновленим курсом.

### `SocketManager`

Файл: `src/socket/SocketManager.ts`

Реалізовані методи:

- `connect(url)` - відкрити з'єднання;
- `disconnect()` - коректно закрити з'єднання;
- `send(message)` - надіслати повідомлення;
- `onMessage(handler)` - підписатися на вхідні події;
- `onStateChange(handler)` - підписатися на зміну стану;
- `simulateConnectionLost()` - імітація обриву для перевірки reconnect.

Стани з'єднання винесені в `SocketConnectionState`:

```text
Disconnected -> Connecting -> Connected -> Reconnecting -> Disconnected
```

При помилці з'єднання `SocketManager` робить мінімум одну автоматичну спробу перепідключення із затримкою 1500 мс.

### Формат WebSocket-події

Файл: `src/realtime/SocketRateEvent.ts`

```ts
type SocketRateEvent = {
  id: number;
  type: 'RATE_UPDATED' | 'SERVER_NOTICE';
  currency: string;
  rate: number;
  message: string;
  changedAt: Date;
};
```

Вхідне повідомлення приходить як JSON-рядок, парситься в `SocketManager`, після чого передається в `SocketRatesContext`.

## Біометрія

Біометрія реалізована через `expo-local-authentication`.

### `ExpoBiometricManager`

Файл: `src/services/BiometricManager.ts`

Методи:

- `checkAvailability()` - перевіряє наявність hardware, enrollment і тип датчика;
- `authenticate(reason: string)` - запускає системний запит біометрії з текстом причини;
- через `BiometricContext` також реалізована логіка `isEnabledByUser`, тобто читання налаштування користувача з AsyncStorage.

Можливі результати:

- `SUCCESS`
- `FAILED`
- `CANCELLED`
- `UNAVAILABLE`

Можливі типи:

- `FINGERPRINT`
- `FACE_ID`
- `UNKNOWN`
- `NONE`

### Централізований стан біометрії

Файл: `src/context/BiometricContext.tsx`

Стани:

```text
Idle -> Authenticating -> Success
Idle -> Authenticating -> Failed
Idle -> Unavailable
```

UI-компоненти не зберігають цю логіку самостійно. Вони беруть готові значення з `BiometricContext`:

- `authState`
- `biometricType`
- `isAvailable`
- `isEnabled`
- `message`
- `mode`

### Mock для біометрії

Файл: `src/services/MockBiometricManager.ts`

Mock-клас потрібен для тестів і для ситуації, коли на емуляторі немає реального датчика. Він може імітувати:

- доступну біометрію;
- недоступну біометрію;
- успішний вхід;
- помилку;
- скасування користувачем.

## Поведінка без інтернету

У застосунку передбачено, що частина даних доступна без мережі.

- Історія конвертацій зберігається локально і доступна після перезапуску.
- Профіль користувача зберігається локально.
- Налаштування біометрії зберігаються локально.
- Правила конвертації читаються з локального сховища, якщо вони вже були завантажені.
- Курси валют після успішного запиту кешуються. Якщо наступний запит не вдасться, застосунок може показати кеш.
- WebSocket без реального сервера працює через fake socket, тому логіка real-time оновлення демонструється локально.

## Тести

Тести знаходяться в папці `__test__`.

Покрито:

- моделі `Currency` і `ConversionRule`;
- функцію `convertCurrency`;
- AsyncStorage для історії, профілю і біометричних налаштувань;
- `RulesRepository`;
- fake WebSocket;
- `SocketManager`;
- mock biometric manager;
- екрани списку, деталей, історії, профілю, live-курсів, socket-подій, login і security.

Приклади тестових файлів:

- `Currency.test.ts`
- `ConversionRule.test.ts`
- `convertCurrency.test.ts`
- `historyStorage.test.ts`
- `profileStorage.test.ts`
- `biometricSettings.test.ts`
- `RulesRepository.test.ts`
- `SocketManager.test.ts`
- `FakeCurrencySocket.test.ts`
- `MockBiometricManager.test.ts`
- `LoginScreen.biometric.test.tsx`
- `SecurityScreen.biometric.test.tsx`

Запуск:

```bash
npm test
```

### Скелет застосунку

- Створено моделі даних з конструкторами.
- Реалізовано більше ніж 3 екрани.
- Є список правил і детальний екран правила.
- Є нижня панель вкладок.
- Є перехід зі списку до деталей і назад.
- Дані на екранах беруться з моделей, context/repository/storage, а не просто з тексту в JSX.

### Локальне сховище

- Підключено AsyncStorage.
- Дані зберігаються між перезапусками.
- Реалізовано save/read list/read one/delete для ключових сутностей.
- Екрани історії, профілю, правил і безпеки працюють зі збереженими даними.
- Додано repository layer.
- Описано REST API contract.
- Зафіксовано стратегію роботи з мережею.

### WebSocket

- Реалізовано `SocketManager`.
- Є стани з'єднання.
- Є reconnect із затримкою.
- Вхідні JSON-повідомлення парсяться в модель `SocketRateEvent`.
- UI оновлюється без перезавантаження.
- Є fake WebSocket, який надсилає повідомлення кожні 3 секунди.
- Додано екрани live-курсів і журналу подій.
- Логіка покрита тестами.

### Біометрія

- Реалізовано `ExpoBiometricManager`.
- Перевіряється доступність датчика.
- Обробляються успіх, помилка, скасування і недоступність.
- Стан біометрії зберігається централізовано в `BiometricContext`.
- Є login-екран з біометрією.
- Є екран безпеки з тумблером.
- Налаштування зберігаються в AsyncStorage.
- Є mock-клас для тестів і емулятора.
- Біометрична логіка покрита автоматизованими тестами.

## Короткий висновок

У цій лабораторній роботі я зробила технічну основу мобільного застосунку: описала моделі, налаштувала навігацію, додала локальне сховище, API-шар, repository, real-time канал через WebSocket, біометричну автентифікацію та автоматизовані тести.
