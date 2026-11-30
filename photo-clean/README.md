# photo-clean 📸

**RU.** Удаляет из фото координаты GPS, модель телефона, дату съёмки и другие метаданные. Поддерживает JPEG и PNG. Работает без интернета и без сторонних библиотек: нужен только Python 3.8+.

**EN.** Removes GPS location, phone model, capture date and other metadata from JPEG and PNG photos. Offline, no third-party libraries, Python 3.8+ only.

## Зачем / Why

Фото с телефона обычно хранит точное место съёмки. Выложили фото кота из квартиры, и по нему можно найти адрес. Многие соцсети вырезают метаданные сами, но мессенджеры (если отправить «файлом»), почта, облака и форумы часто оставляют всё как есть.

A phone photo usually carries the exact place it was taken. Social networks often strip it, but files sent "as a document", e-mail, cloud links and forums often keep it.

## Как пользоваться / Usage

```
python photo-clean.py --check photo.jpg          # только показать, что внутри / only show
python photo-clean.py photo.jpg                  # → photo.clean.jpg, оригинал не трогаем
python photo-clean.py "C:\Users\me\Pictures\trip" # вся папка / whole folder
python photo-clean.py --inplace photo.jpg        # перезаписать оригинал / overwrite original
```

Пример вывода / Sample output:

```
sample.jpg
  - GPS location: 55.75580 N, 37.61730 E
  - camera maker: Xiaomi
  - camera model: Redmi Note 13 Pro
  - date taken: 2026:11:28 14:03:51
  - comment
  saved without metadata: sample.clean.jpg (258 bytes removed)
```

## Что удаляется / What is removed

- JPEG: EXIF (GPS, камера, даты, серийные номера), XMP, IPTC/Photoshop, комментарии, блоки производителя, а также всё, что телефон дописал после самой картинки: видео «живого фото», дополнительные снимки и их индекс (MPF). У этих частей бывают свои метаданные с GPS.
- PNG: текстовые заметки (`tEXt`, `iTXt`, `zTXt`), `eXIf`, `tIME`.

Сама картинка не пересжимается: пиксели остаются байт в байт те же. Цветовой профиль (ICC) сохраняется.

The image is not re-encoded: pixel data stays byte-for-byte identical. The ICC colour profile is kept.

⚠️ Вместе с EXIF уходит и флаг «повернуть», поэтому некоторые программы могут показать вертикальное фото с телефона лёжа. Если это важно, сначала поверните фото в редакторе и сохраните.

JPEG also loses whatever the phone appended after the picture: motion-photo video, extra images and their MPF index. Those parts can carry their own GPS.

⚠️ The EXIF "rotate" flag goes too, so some viewers may show a portrait phone photo sideways.

## Проверка / Test

```
python tests/make-sample.py any.jpg sample.jpg   # фото с вымышленным GPS (Красная площадь)
python photo-clean.py sample.jpg
```

Проверено 30.11.2026: после очистки файл совпал с исходным фото до добавления метаданных байт в байт. Отдельно проверены обычный и прогрессивный JPEG с дописанным после картинки вторым снимком (как у «живых фото»): он удаляется, пиксели основной картинки не меняются.
