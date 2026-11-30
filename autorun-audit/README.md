# autorun-audit 🚪

**RU.** Показывает всё, что запускается вместе с Windows, и проверяет у каждой программы цифровую подпись. Только чтение: скрипт ничего не меняет, не удаляет и никуда не отправляет. Нужен только встроенный PowerShell.

**EN.** Lists everything that starts with Windows and checks each program's digital signature. Read-only: changes nothing, deletes nothing, sends nothing. Built-in PowerShell only.

## Зачем / Why

Вредоносная программа хочет пережить перезагрузку, поэтому почти всегда прописывается в автозапуск: реестр Run, папку «Автозагрузка», планировщик задач или службу. Диспетчер задач показывает только часть этих мест.

Malware wants to survive a reboot, so it almost always registers itself to start automatically. Task Manager shows only some of these places.

## Где смотрит / Where it looks

- Реестр: `Run` и `RunOnce` для текущего пользователя и всех пользователей (32 и 64 бит)
- Папки «Автозагрузка»
- Задачи планировщика вне `\Microsoft\`
- Службы с автозапуском не от Microsoft

## Как пользоваться / Usage

```powershell
powershell -ExecutionPolicy Bypass -File .\autorun-audit.ps1
.\autorun-audit.ps1 -OnlySuspicious      # только отмеченные «!»
.\autorun-audit.ps1 -Csv report.csv      # сохранить таблицу
```

`-ExecutionPolicy Bypass` действует только на этот запуск и настройки системы не меняет. Права администратора не нужны, но с ними видно больше служб.

```
Autorun audit: 31 entries, 5 need a look (marked !)
Flag Where             Name           Signer        Why
!    Registry HKCU\Run OldVPN                       file missing
!    Service           some-service                 unsigned
     Registry HKCU\Run Discord        Discord Inc.
```

## Что значит «!» / What "!" means

| Причина | Что это обычно | Что делать |
| :--- | :--- | :--- |
| `unsigned` | программа без цифровой подписи: часто небольшие утилиты, иногда вредонос | узнать, что это за программа и ставили ли вы её |
| `file missing` | программу удалили, а запись осталась | обычно безопасно убрать запись в «Диспетчер задач → Автозагрузка» |
| `runs from temp/downloads` | запуск из временной папки или «Загрузок» | подозрительно, проверить в первую очередь |
| `script` | запуск скрипта (.vbs, .ps1, .bat...) | посмотреть, что внутри |
| `hidden PowerShell` | закодированная команда PowerShell или загрузка из интернета | очень подозрительно, проверить антивирусом |
| `signature: HashMismatch` и т. п. | подпись есть, но файл изменён | очень подозрительно |

«!» — повод посмотреть, а не доказательство вируса. Не удаляйте то, что не узнаёте, сразу: сначала поищите имя файла и проверьте его на virustotal.com.

"!" is a reason to look, not proof of malware.

Проверено 30.11.2026 на Windows 11 Pro: 31 запись, 5 отмечены (одна оставшаяся запись удалённой программы и четыре неподписанных клиента), около 5 секунд.
