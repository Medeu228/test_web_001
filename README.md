# Lumi: демо-лендинг салона с заявками в Telegram

## Запуск
1. В Telegram откройте @BotFather, выполните /newbot и сохраните токен.
2. Напишите своему боту любое сообщение.
3. Откройте https://api.telegram.org/bot<ТОКЕН>/getUpdates и найдите "chat":{"id":...}.
4. Загрузите эту папку в репозиторий GitHub (index.html и functions/ должны быть в корне).
5. Cloudflare: Workers & Pages → создать проект Pages → подключить репозиторий.
   Framework preset: None, build command пустая, output directory: /
6. В настройках проекта добавьте переменные BOT_TOKEN (как Secret) и CHAT_ID.
7. Запустите деплой заново и отправьте тестовую заявку.

Токен не записывайте в файлы и не коммитьте.