# pwned-check 🔑

**RU.** Проверяет, встречался ли пароль в известных утечках, и **не отправляет сам пароль никуда**. Использует базу Have I Been Pwned (больше 900 млн утёкших паролей) по методу k-anonymity. Нужен только Python 3.8+.

**EN.** Checks whether a password appears in known data leaks **without sending the password anywhere**. Uses the Have I Been Pwned database via k-anonymity. Python 3.8+ only.

## Как это устроено / How it stays private

```
пароль ──SHA-1 на вашем ПК──► 5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8
                               └─┬─┘
               в интернет уходит только «5BAA6»
сервис отвечает списком ~800 окончаний хешей на «5BAA6…», сравнение — у вас
```

Ни пароль, ни полный хеш компьютер не покидают. Ответ сервиса дополняется «пустыми» строками (`Add-Padding`), поэтому даже по размеру ответа ничего не понять.

Neither the password nor its full hash leaves your computer. Only the first 5 hash characters are sent; the match is done locally. Responses are padded.

## Как пользоваться / Usage

```
python pwned-check.py          # спросит пароль, на экране он не виден
python pwned-check.py --many   # несколько паролей подряд, пустая строка — выход
```

```
Password (hidden, Enter = quit):
❌ Found in leaks 2,266,677 times. Attackers try it first: change it now.
```

Коды выхода / exit codes: `0` — не найден, `1` — найден, `2` — нет связи с сервисом.

## Важно / Notes

- «Не найден» не значит «надёжный». Пароль `Kira2026!` может не быть в базе, но подбирается за минуты. Лучше длинная фраза из 4–5 случайных слов и менеджер паролей.
- Не передавайте пароли аргументом командной строки: они остаются в истории терминала. Поэтому у скрипта такого режима нет.
- "Not found" does not mean "strong". Prefer a long passphrase and a password manager.

Проверено 30.11.2026: `password123` — 2,27 млн утечек, `qwerty` — 30,8 млн, случайная строка из 32 символов — не найдена.
