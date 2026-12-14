# Проверка Django Admin в Playwright

Три независимых теста проверяют стандартный интерфейс [Django Admin](https://www.djangoproject.com/). Перед каждым сценарием Chromium открывает форму входа и авторизуется под временной тестовой учётной записью.

| Сценарий | Что проверяется |
| --- | --- |
| Текст страницы | После входа видны заголовок Site administration и ссылки Groups и Users. |
| Поиск | В списке две группы. После ввода Edit и нажатия Search остаётся только Editors. |
| Навигация | Ссылка Editors открывает другую страницу. Проверяются новый URL, заголовок Change group и имя в форме. |

## Результат запуска

![Отчёт Playwright с тремя пройденными тестами](results.png)

## Как повторить

Нужны Node.js 24 с npm и Python 3.12 или 3.13. Из корня проекта создайте виртуальное окружение командой `python -m venv .venv`. Активируйте его через `source .venv/bin/activate` в Bash или `.venv\Scripts\Activate.ps1` в PowerShell.

```sh
python -m pip install -r requirements.txt
npm ci
npx playwright install chromium
npm test
npx playwright show-report
```

Playwright запускает локальный сервер на порту 8765. Файл [server.py](server.py) подключает встроенную панель Django, создаёт временную базу SQLite и две группы. Пароль генерируется при запуске. Все действия выполняются через браузер без подмены ответов сервера.

Код проверок находится в [admin.spec.js](admin.spec.js).
