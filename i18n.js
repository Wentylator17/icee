/* ICEE: tłumaczenia interfejsu.
   Teksty w aplikacji są pisane po polsku (język źródłowy). Ten plik podmienia je na wybrany język:
   - klucz = polski tekst, dalej kolejno: en, de, es, fr, ru, uk
   - {0}, {1} = fragment zmienny (też tłumaczony); {#0} = fragment zmienny, którego nie tłumaczymy (np. nazwa profilu)
   Nowy język: dodaj go w LANGS i dopisz kolumnę w każdym wierszu ROWS. */
(function () {
const LANGS = [
  { c: 'pl', n: 'Polski', l: 'pl-PL' },
  { c: 'en', n: 'English', l: 'en-GB' },
  { c: 'de', n: 'Deutsch', l: 'de-DE' },
  { c: 'es', n: 'Español', l: 'es-ES' },
  { c: 'fr', n: 'Français', l: 'fr-FR' },
  { c: 'ru', n: 'Русский', l: 'ru-RU' },
  { c: 'uk', n: 'Українська', l: 'uk-UA' }
];
const IDX = { en: 0, de: 1, es: 2, fr: 3, ru: 4, uk: 5 };

const ROWS = [
/* ---- menu i strony ---- */
["Home","Home","Start","Inicio","Accueil","Главная","Головна"],
["Crosshair","Crosshair","Fadenkreuz","Mira","Viseur","Прицел","Приціл"],
["Profile","Profiles","Profile","Perfiles","Profils","Профили","Профілі"],
["Presets","Presets","Presets","Preajustes","Préréglages","Пресеты","Пресети"],
["Presety","Presets","Presets","Preajustes","Préréglages","Пресеты","Пресети"],
["Ogólne","General","Allgemein","General","Général","Общие","Загальні"],
["Gotowe celowniki do popularnych gier. Kliknij, żeby wczytać do edytora, a potem zapisz jako profil.","Ready-made crosshairs for popular games. Click to load into the editor, then save as a profile.","Fertige Fadenkreuze für beliebte Spiele. Klicke zum Laden in den Editor und speichere sie dann als Profil.","Miras listas para juegos populares. Haz clic para cargarla en el editor y luego guárdala como perfil.","Viseurs prêts à l’emploi pour les jeux populaires. Clique pour charger dans l’éditeur, puis enregistre-le comme profil.","Готовые прицелы для популярных игр. Нажмите, чтобы загрузить в редактор, затем сохраните как профиль.","Готові приціли для популярних ігор. Натисніть, щоб завантажити в редактор, а потім збережіть як профіль."],
["Profiles","Profiles","Profile","Perfiles","Profils","Профили","Профілі"],
["Keybinds","Keybinds","Tastenkürzel","Atajos","Raccourcis","Клавиши","Клавіші"],
["License","License","Lizenz","Licencia","Licence","Лицензия","Ліцензія"],
["Ustawienia","Settings","Einstellungen","Ajustes","Paramètres","Настройки","Налаштування"],
["Nowości","News","Neuigkeiten","Novedades","Nouveautés","Новости","Новини"],
["Najnowsze zmiany i aktualizacje","Latest changes and updates","Neueste Änderungen und Updates","Últimos cambios y actualizaciones","Dernières modifications et mises à jour","Последние изменения и обновления","Останні зміни та оновлення"],
["Celownik","Crosshair","Fadenkreuz","Mira","Viseur","Прицел","Приціл"],
["Stwórz swój własny celownik","Create your own crosshair","Erstelle dein eigenes Fadenkreuz","Crea tu propia mira","Crée ton propre viseur","Создайте свой прицел","Створіть власний приціл"],
["Twoje zapisane celowniki","Your saved crosshairs","Deine gespeicherten Fadenkreuze","Tus miras guardadas","Tes viseurs enregistrés","Ваши сохранённые прицелы","Ваші збережені приціли"],
["Skróty klawiszowe do przełączania celowników","Shortcuts for switching crosshairs","Tastenkürzel zum Wechseln der Fadenkreuze","Atajos para cambiar de mira","Raccourcis pour changer de viseur","Горячие клавиши для переключения прицелов","Гарячі клавіші для перемикання прицілів"],
["Wygląd i aktualizacje","Appearance and updates","Aussehen und Updates","Apariencia y actualizaciones","Apparence et mises à jour","Внешний вид и обновления","Вигляд та оновлення"],
["Klucz i funkcje Premium","License key and Premium features","Lizenzschlüssel und Premium-Funktionen","Clave de licencia y funciones Premium","Clé de licence et fonctions Premium","Ключ лицензии и функции Premium","Ключ ліцензії та функції Premium"],
["Wygląd","Appearance","Aussehen","Apariencia","Apparence","Внешний вид","Вигляд"],
["Kolor akcentu","Accent colour","Akzentfarbe","Color de acento","Couleur d’accent","Цвет акцента","Колір акценту"],
["Język","Language","Sprache","Idioma","Langue","Язык","Мова"],
["Discord","Discord","Discord","Discord","Discord","Discord","Discord"],
["Dołącz do naszego Discorda","Join our Discord","Tritt unserem Discord bei","Únete a nuestro Discord","Rejoins notre Discord","Присоединяйтесь к нашему Discord","Приєднуйтесь до нашого Discord"],
["Minimalizuj","Minimise","Minimieren","Minimizar","Réduire","Свернуть","Згорнути"],
["Maksymalizuj","Maximise","Maximieren","Maximizar","Agrandir","Развернуть","Розгорнути"],
["Zamknij","Close","Schließen","Cerrar","Fermer","Закрыть","Закрити"],

/* ---- przyciski ogólne ---- */
["Zapisz","Save","Speichern","Guardar","Enregistrer","Сохранить","Зберегти"],
["Anuluj","Cancel","Abbrechen","Cancelar","Annuler","Отмена","Скасувати"],
["Usuń","Delete","Löschen","Eliminar","Supprimer","Удалить","Видалити"],
["Usuń wszystkie","Delete all","Alle löschen","Eliminar todas","Tout supprimer","Удалить все","Видалити всі"],
["Usuń wygasłe","Delete expired","Abgelaufene löschen","Eliminar caducadas","Supprimer les expirées","Удалить истёкшие","Видалити прострочені"],
["Wróć","Back","Zurück","Volver","Retour","Назад","Назад"],
["Reset","Reset","Zurücksetzen","Restablecer","Réinitialiser","Сброс","Скинути"],
["Zmień nazwę","Rename","Umbenennen","Renombrar","Renommer","Переименовать","Перейменувати"],
["Pokaż","Show","Anzeigen","Mostrar","Afficher","Показать","Показати"],
["Ukryj","Hide","Ausblenden","Ocultar","Masquer","Скрыть","Сховати"],
["Importuj","Import","Importieren","Importar","Importer","Импортировать","Імпортувати"],
["Importuj kod","Import code","Code importieren","Importar código","Importer un code","Импорт кода","Імпорт коду"],
["Wklej kod profilu ze schowka","Paste a profile code from the clipboard","Profilcode aus der Zwischenablage einfügen","Pegar un código de perfil del portapapeles","Coller un code de profil depuis le presse-papiers","Вставить код профиля из буфера обмена","Вставити код профілю з буфера обміну"],
["Importuj profil","Import profile","Profil importieren","Importar perfil","Importer un profil","Импорт профиля","Імпорт профілю"],
["Podaj nazwę dla importowanego profilu.","Enter a name for the imported profile.","Gib einen Namen für das importierte Profil ein.","Escribe un nombre para el perfil importado.","Saisis un nom pour le profil importé.","Введите имя для импортируемого профиля.","Введіть назву для імпортованого профілю."],
["Funkcja Premium","Premium feature","Premium-Funktion","Función Premium","Fonction Premium","Функция Premium","Функція Premium"],
["Przejdź do licencji","Go to license","Zur Lizenz","Ir a la licencia","Aller à la licence","Перейти к лицензии","Перейти до ліцензії"],
["Ta funkcja","This feature","Diese Funktion","Esta función","Cette fonction","Эта функция","Ця функція"],
["{0} wymaga aktywnej licencji Premium. Klucz aktywujesz w zakładce License.","{0} requires an active Premium license. You can activate a key in the License tab.","{0} erfordert eine aktive Premium-Lizenz. Den Schlüssel aktivierst du im Tab „Lizenz“.","{0} requiere una licencia Premium activa. Puedes activar una clave en la pestaña Licencia.","{0} nécessite une licence Premium active. Tu peux activer une clé dans l’onglet Licence.","{0} требует активной лицензии Premium. Ключ можно активировать на вкладке «Лицензия».","{0} потребує активної ліцензії Premium. Ключ можна активувати на вкладці «Ліцензія»."],
["Więcej niż {0} profile","More than {0} profiles","Mehr als {0} Profile","Más de {0} perfiles","Plus de {0} profils","Больше {0} профилей","Більше {0} профілів"],
["Więcej niż {0} skróty profili","More than {0} profile shortcuts","Mehr als {0} Profil-Tastenkürzel","Más de {0} atajos de perfil","Plus de {0} raccourcis de profil","Больше {0} горячих клавиш профилей","Більше {0} гарячих клавіш профілів"],
["Eksport profili","Profile export","Profil-Export","Exportar perfiles","Export de profils","Экспорт профилей","Експорт профілів"],
["Import profili","Profile import","Profil-Import","Importar perfiles","Import de profils","Импорт профилей","Імпорт профілів"],
["Poświata i animacje celownika","Crosshair glow and animations","Glow und Animationen des Fadenkreuzes","Brillo y animaciones de la mira","Halo et animations du viseur","Свечение и анимации прицела","Світіння та анімації прицілу"],
["Edytor zaawansowany","Advanced editor","Erweiterter Editor","Editor avanzado","Éditeur avancé","Расширенный редактор","Розширений редактор"],

/* ---- aktualizacje ---- */
["Aktualizacje","Updates","Updates","Actualizaciones","Mises à jour","Обновления","Оновлення"],
["Wersja","Version","Version","Versión","Version","Версия","Версія"],
["Sprawdź aktualizacje","Check for updates","Nach Updates suchen","Buscar actualizaciones","Rechercher des mises à jour","Проверить обновления","Перевірити оновлення"],
["Zainstaluj i uruchom ponownie","Install and restart","Installieren und neu starten","Instalar y reiniciar","Installer et redémarrer","Установить и перезапустить","Встановити й перезапустити"],
["Aplikacja sama sprawdza aktualizacje, pobiera je w tle i instaluje przy zamknięciu lub po kliknięciu przycisku.","The app checks for updates by itself, downloads them in the background and installs them on exit or when you click the button.","Die App sucht selbst nach Updates, lädt sie im Hintergrund herunter und installiert sie beim Beenden oder per Klick auf die Schaltfläche.","La aplicación busca actualizaciones por sí sola, las descarga en segundo plano y las instala al cerrar o al pulsar el botón.","L’application recherche seule les mises à jour, les télécharge en arrière-plan et les installe à la fermeture ou en cliquant sur le bouton.","Приложение само проверяет обновления, скачивает их в фоне и устанавливает при закрытии или по нажатию кнопки.","Застосунок сам перевіряє оновлення, завантажує їх у фоні та встановлює під час закриття або після натискання кнопки."],
["Sprawdź, czy jest nowsza wersja","Check whether a newer version is available","Prüfe, ob eine neuere Version verfügbar ist","Comprueba si hay una versión más reciente","Vérifie s’il existe une version plus récente","Проверьте, есть ли новая версия","Перевірте, чи є новіша версія"],
["Sprawdzanie…","Checking…","Prüfe …","Comprobando…","Vérification…","Проверка…","Перевірка…"],
["Masz najnowszą wersję","You have the latest version","Du hast die neueste Version","Tienes la última versión","Tu as la dernière version","У вас последняя версия","У вас остання версія"],
["Pobieranie wersji {#0}…","Downloading version {#0}…","Version {#0} wird heruntergeladen …","Descargando la versión {#0}…","Téléchargement de la version {#0}…","Загрузка версии {#0}…","Завантаження версії {#0}…"],
["Wersja {#0} jest gotowa do instalacji","Version {#0} is ready to install","Version {#0} ist installationsbereit","La versión {#0} está lista para instalar","La version {#0} est prête à être installée","Версия {#0} готова к установке","Версія {#0} готова до встановлення"],
["Nie udało się sprawdzić aktualizacji. Spróbuj ponownie później","Could not check for updates. Try again later","Updates konnten nicht geprüft werden. Versuche es später erneut","No se pudieron comprobar las actualizaciones. Inténtalo más tarde","Impossible de rechercher les mises à jour. Réessaie plus tard","Не удалось проверить обновления. Повторите попытку позже","Не вдалося перевірити оновлення. Спробуйте пізніше"],
["Aktualizacje działają w zainstalowanej aplikacji","Updates work in the installed app","Updates funktionieren in der installierten App","Las actualizaciones funcionan en la aplicación instalada","Les mises à jour fonctionnent dans l’application installée","Обновления работают в установленном приложении","Оновлення працюють в установленому застосунку"],
["Aktualizacja gotowa. Zainstaluj ją w Ustawieniach","Update ready. Install it in Settings","Update bereit. Installiere es in den Einstellungen","Actualización lista. Instálala en Ajustes","Mise à jour prête. Installe-la dans les paramètres","Обновление готово. Установите его в настройках","Оновлення готове. Встановіть його в налаштуваннях"],

/* ---- licencja ---- */
["Licencja","License","Lizenz","Licencia","Licence","Лицензия","Ліцензія"],
["Licencja {#0}","License {#0}","Lizenz {#0}","Licencia {#0}","Licence {#0}","Лицензия {#0}","Ліцензія {#0}"],
["Klucz licencyjny","License key","Lizenzschlüssel","Clave de licencia","Clé de licence","Лицензионный ключ","Ліцензійний ключ"],
["Wklej klucz ICEE-...","Paste your ICEE-... key","ICEE-... Schlüssel einfügen","Pega la clave ICEE-...","Colle la clé ICEE-...","Вставьте ключ ICEE-...","Вставте ключ ICEE-..."],
["Aktywuj klucz","Activate key","Schlüssel aktivieren","Activar clave","Activer la clé","Активировать ключ","Активувати ключ"],
["Twoje licencje","Your licenses","Deine Lizenzen","Tus licencias","Tes licences","Ваши лицензии","Ваші ліцензії"],
["Licencje nie sumują się: Premium działa do daty wygaśnięcia najdłuższej z nich. Każdy klucz można aktywować tylko raz.","Licenses do not add up: Premium lasts until the longest one expires. Each key can only be activated once.","Lizenzen addieren sich nicht: Premium läuft bis zum Ablauf der längsten. Jeder Schlüssel kann nur einmal aktiviert werden.","Las licencias no se suman: Premium dura hasta que caduca la más larga. Cada clave solo se puede activar una vez.","Les licences ne s’additionnent pas : Premium dure jusqu’à l’expiration de la plus longue. Chaque clé ne peut être activée qu’une fois.","Лицензии не суммируются: Premium действует до окончания самой длинной. Каждый ключ можно активировать только один раз.","Ліцензії не додаються: Premium діє до завершення найдовшої. Кожен ключ можна активувати лише один раз."],
["Co daje Premium","What Premium gives you","Das bietet Premium","Qué incluye Premium","Ce que Premium apporte","Что даёт Premium","Що дає Premium"],
["Warstwy, rysowanie piksel po pikselu, obrazy, kształty i tekst","Layers, pixel-by-pixel drawing, images, shapes and text","Ebenen, Pixelzeichnen, Bilder, Formen und Text","Capas, dibujo píxel a píxel, imágenes, formas y texto","Calques, dessin pixel par pixel, images, formes et texte","Слои, рисование по пикселям, изображения, фигуры и текст","Шари, малювання піксель за пікселем, зображення, фігури та текст"],
["Animacja celowania (ADS)","Aiming animation (ADS)","Zielanimation (ADS)","Animación de apuntado (ADS)","Animation de visée (ADS)","Анимация прицеливания (ADS)","Анімація прицілювання (ADS)"],
["Celownik zmienia wygląd po przytrzymaniu przycisku myszy","The crosshair changes while you hold a mouse button","Das Fadenkreuz ändert sich, solange du eine Maustaste hältst","La mira cambia mientras mantienes pulsado un botón del ratón","Le viseur change tant que tu maintiens un bouton de la souris","Прицел меняется, пока удерживается кнопка мыши","Приціл змінюється, поки утримується кнопка миші"],
["Poświata i animacje","Glow and animations","Glow und Animationen","Brillo y animaciones","Halo et animations","Свечение и анимации","Світіння та анімації"],
["Pulsacja, obrót, mruganie i tęcza","Pulse, rotation, blinking and rainbow","Pulsieren, Drehung, Blinken und Regenbogen","Pulso, rotación, parpadeo y arcoíris","Pulsation, rotation, clignotement et arc-en-ciel","Пульсация, вращение, мигание и радуга","Пульсація, обертання, миготіння та веселка"],
["Bez limitu profili","Unlimited profiles","Unbegrenzte Profile","Perfiles ilimitados","Profils illimités","Неограниченное число профилей","Необмежена кількість профілів"],
["Wersja darmowa: do 3 profili","Free version: up to 3 profiles","Kostenlose Version: bis zu 3 Profile","Versión gratuita: hasta 3 perfiles","Version gratuite : jusqu’à 3 profils","Бесплатная версия: до 3 профилей","Безкоштовна версія: до 3 профілів"],
["Bez limitu skrótów","Unlimited shortcuts","Unbegrenzte Tastenkürzel","Atajos ilimitados","Raccourcis illimités","Неограниченное число горячих клавиш","Необмежена кількість гарячих клавіш"],
["Wersja darmowa: do 2 skrótów profili","Free version: up to 2 profile shortcuts","Kostenlose Version: bis zu 2 Profil-Tastenkürzel","Versión gratuita: hasta 2 atajos de perfil","Version gratuite : jusqu’à 2 raccourcis de profil","Бесплатная версия: до 2 горячих клавиш профилей","Безкоштовна версія: до 2 гарячих клавіш профілів"],
["Eksport i import profili","Profile export and import","Profile exportieren und importieren","Exportar e importar perfiles","Export et import de profils","Экспорт и импорт профилей","Експорт та імпорт профілів"],
["Udostępniaj celowniki kodem ze schowka","Share crosshairs as a code from the clipboard","Teile Fadenkreuze per Code aus der Zwischenablage","Comparte miras con un código del portapapeles","Partage tes viseurs avec un code du presse-papiers","Делитесь прицелами с помощью кода из буфера обмена","Діліться прицілами за допомогою коду з буфера обміну"],
["Premium aktywne","Premium active","Premium aktiv","Premium activo","Premium actif","Premium активен","Premium активний"],
["Wersja darmowa","Free version","Kostenlose Version","Versión gratuita","Version gratuite","Бесплатная версия","Безкоштовна версія"],
["licencja aktywna","license active","Lizenz aktiv","licencia activa","licence active","лицензия активна","ліцензія активна"],
["Licencja bezterminowa","Lifetime license","Unbefristete Lizenz","Licencia permanente","Licence illimitée","Бессрочная лицензия","Безстрокова ліцензія"],
["Wygasa {#0} · zostało {1}","Expires {#0} · {1} left","Läuft ab am {#0} · noch {1}","Caduca el {#0} · quedan {1}","Expire le {#0} · il reste {1}","Истекает {#0} · осталось {1}","Спливає {#0} · залишилось {1}"],
["Ostatnia licencja wygasła {#0}","Your last license expired on {#0}","Deine letzte Lizenz ist am {#0} abgelaufen","Tu última licencia caducó el {#0}","Ta dernière licence a expiré le {#0}","Последняя лицензия истекла {#0}","Остання ліцензія спливла {#0}"],
["Wklej klucz, aby odblokować funkcje Premium","Paste a key to unlock Premium features","Füge einen Schlüssel ein, um Premium-Funktionen freizuschalten","Pega una clave para desbloquear las funciones Premium","Colle une clé pour débloquer les fonctions Premium","Вставьте ключ, чтобы открыть функции Premium","Вставте ключ, щоб відкрити функції Premium"],
["Nie masz jeszcze żadnej licencji.","You don’t have any license yet.","Du hast noch keine Lizenz.","Aún no tienes ninguna licencia.","Tu n’as encore aucune licence.","У вас пока нет лицензий.","У вас ще немає жодної ліцензії."],
["Bezterminowa","Lifetime","Unbefristet","Permanente","Illimitée","Бессрочная","Безстрокова"],
["Wygasła","Expired","Abgelaufen","Caducada","Expirée","Истекла","Спливла"],
["Wygasa wkrótce","Expiring soon","Läuft bald ab","Caduca pronto","Expire bientôt","Скоро истекает","Скоро спливе"],
["Aktywna","Active","Aktiv","Activa","Active","Активна","Активна"],
["Aktywowana {#0} · {1}","Activated {#0} · {1}","Aktiviert am {#0} · {1}","Activada el {#0} · {1}","Activée le {#0} · {1}","Активирована {#0} · {1}","Активована {#0} · {1}"],
["wygasa {#0} ({1})","expires {#0} ({1})","läuft ab am {#0} ({1})","caduca el {#0} ({1})","expire le {#0} ({1})","истекает {#0} ({1})","спливає {#0} ({1})"],
["wygasła {#0}","expired {#0}","abgelaufen am {#0}","caducó el {#0}","expirée le {#0}","истекла {#0}","спливла {#0}"],
["bez limitu czasu","no time limit","ohne Zeitlimit","sin límite de tiempo","sans limite de durée","без ограничения по времени","без обмеження за часом"],
["bez limitu","unlimited","unbegrenzt","sin límite","illimitée","без ограничений","без обмежень"],
["bezterminowo","lifetime","unbefristet","permanente","illimitée","бессрочно","безстроково"],
["wygasła","expired","abgelaufen","caducada","expirée","истекла","спливла"],
["{#0} dni","{#0} days","{#0} Tage","{#0} días","{#0} jours","{#0} дн.","{#0} дн."],
["1 dzień {#0} godz.","1 day {#0} h","1 Tag {#0} Std.","1 día {#0} h","1 jour {#0} h","1 день {#0} ч","1 день {#0} год"],
["{#0} godz. {#1} min","{#0} h {#1} min","{#0} Std. {#1} Min.","{#0} h {#1} min","{#0} h {#1} min","{#0} ч {#1} мин","{#0} год {#1} хв"],
["{#0} min","{#0} min","{#0} Min.","{#0} min","{#0} min","{#0} мин","{#0} хв"],
["Usunąć licencję?","Delete license?","Lizenz löschen?","¿Eliminar la licencia?","Supprimer la licence ?","Удалить лицензию?","Видалити ліцензію?"],
["Usuń licencję","Delete license","Lizenz löschen","Eliminar licencia","Supprimer la licence","Удалить лицензию","Видалити ліцензію"],
["{0} zostanie usunięta, a jej klucza nie będzie można użyć ponownie.","{0} will be deleted and its key cannot be used again.","{0} wird gelöscht und der Schlüssel kann nicht erneut verwendet werden.","{0} se eliminará y su clave no podrá volver a usarse.","{0} sera supprimée et sa clé ne pourra plus être utilisée.","{0} будет удалена, а её ключ нельзя будет использовать повторно.","{0} буде видалено, а її ключ не можна буде використати повторно."],
["Usunąć wygasłe licencje?","Delete expired licenses?","Abgelaufene Lizenzen löschen?","¿Eliminar las licencias caducadas?","Supprimer les licences expirées ?","Удалить истёкшие лицензии?","Видалити прострочені ліцензії?"],
["Wygasłe licencje zostaną usunięte z listy.","Expired licenses will be removed from the list.","Abgelaufene Lizenzen werden aus der Liste entfernt.","Las licencias caducadas se quitarán de la lista.","Les licences expirées seront retirées de la liste.","Истёкшие лицензии будут удалены из списка.","Прострочені ліцензії буде видалено зі списку."],
["Usunąć wszystkie licencje?","Delete all licenses?","Alle Lizenzen löschen?","¿Eliminar todas las licencias?","Supprimer toutes les licences ?","Удалить все лицензии?","Видалити всі ліцензії?"],
["Premium zostanie wyłączone. Użytych kluczy nie da się aktywować ponownie.","Premium will be turned off. Used keys cannot be activated again.","Premium wird deaktiviert. Verwendete Schlüssel können nicht erneut aktiviert werden.","Premium se desactivará. Las claves usadas no se pueden volver a activar.","Premium sera désactivé. Les clés utilisées ne peuvent pas être réactivées.","Premium будет отключён. Использованные ключи нельзя активировать повторно.","Premium буде вимкнено. Використані ключі не можна активувати повторно."],
["Nieprawidłowy format klucza","Invalid key format","Ungültiges Schlüsselformat","Formato de clave no válido","Format de clé invalide","Неверный формат ключа","Недійсний формат ключа"],
["Klucz jest nieprawidłowy","The key is invalid","Der Schlüssel ist ungültig","La clave no es válida","La clé est invalide","Ключ недействителен","Ключ недійсний"],
["Nie można sprawdzić klucza","Could not verify the key","Der Schlüssel konnte nicht geprüft werden","No se pudo verificar la clave","Impossible de vérifier la clé","Не удалось проверить ключ","Не вдалося перевірити ключ"],
["Ten klucz już wygasł. Wygeneruj nowy w ICEE Keygen.","This key has already expired. Generate a new one in ICEE Keygen.","Dieser Schlüssel ist bereits abgelaufen. Erzeuge einen neuen im ICEE Keygen.","Esta clave ya caducó. Genera una nueva en ICEE Keygen.","Cette clé a déjà expiré. Génère-en une nouvelle dans ICEE Keygen.","Срок действия ключа истёк. Создайте новый в ICEE Keygen.","Термін дії ключа минув. Створіть новий в ICEE Keygen."],
["Ten klucz został już użyty.","This key has already been used.","Dieser Schlüssel wurde bereits verwendet.","Esta clave ya se ha usado.","Cette clé a déjà été utilisée.","Этот ключ уже использован.","Цей ключ уже використано."],
["Licencja aktywowana","License activated","Lizenz aktiviert","Licencia activada","Licence activée","Лицензия активирована","Ліцензію активовано"],
["Licencja usunięta","License deleted","Lizenz gelöscht","Licencia eliminada","Licence supprimée","Лицензия удалена","Ліцензію видалено"],
["Usunięto wygasłe licencje","Expired licenses deleted","Abgelaufene Lizenzen gelöscht","Licencias caducadas eliminadas","Licences expirées supprimées","Истёкшие лицензии удалены","Прострочені ліцензії видалено"],
["Usunięto wszystkie licencje","All licenses deleted","Alle Lizenzen gelöscht","Todas las licencias eliminadas","Toutes les licences supprimées","Все лицензии удалены","Усі ліцензії видалено"],
["Licencja wygasła. Edytor zaawansowany jest zablokowany","License expired. The advanced editor is locked","Lizenz abgelaufen. Der erweiterte Editor ist gesperrt","Licencia caducada. El editor avanzado está bloqueado","Licence expirée. L’éditeur avancé est verrouillé","Лицензия истекла. Расширенный редактор заблокирован","Ліцензія спливла. Розширений редактор заблоковано"],

/* ---- crosshair ---- */
["Pokaż na ekranie","Show on screen","Auf dem Bildschirm anzeigen","Mostrar en pantalla","Afficher à l’écran","Показывать на экране","Показувати на екрані"],
["Skrót klawiszowy","Keyboard shortcut","Tastenkürzel","Atajo de teclado","Raccourci clavier","Горячая клавиша","Гаряча клавіша"],
["Kliknij i naciśnij nowy skrót","Click and press a new shortcut","Klicken und neues Tastenkürzel drücken","Haz clic y pulsa un nuevo atajo","Clique puis appuie sur un nouveau raccourci","Нажмите и введите новое сочетание","Натисніть і введіть нове сполучення"],
["Esc = anuluj","Esc = cancel","Esc = abbrechen","Esc = cancelar","Échap = annuler","Esc = отмена","Esc = скасувати"],
["Naciśnij klawisz…","Press a key…","Taste drücken …","Pulsa una tecla…","Appuie sur une touche…","Нажмите клавишу…","Натисніть клавішу…"],
["Wyłączony","Off","Aus","Desactivado","Désactivé","Выключено","Вимкнено"],
["Skrót włączony","Shortcut enabled","Tastenkürzel aktiviert","Atajo activado","Raccourci activé","Сочетание включено","Сполучення увімкнено"],
["Skrót wyłączony. Użyj przełącznika Pokaż na ekranie","Shortcut disabled. Use the Show on screen switch","Tastenkürzel deaktiviert. Nutze den Schalter „Auf dem Bildschirm anzeigen“","Atajo desactivado. Usa el interruptor Mostrar en pantalla","Raccourci désactivé. Utilise le bouton Afficher à l’écran","Сочетание отключено. Используйте переключатель «Показывать на экране»","Сполучення вимкнено. Скористайтеся перемикачем «Показувати на екрані»"],
["Zapisano skrót: {#0}","Shortcut saved: {#0}","Tastenkürzel gespeichert: {#0}","Atajo guardado: {#0}","Raccourci enregistré : {#0}","Сочетание сохранено: {#0}","Сполучення збережено: {#0}"],
["Ten klawisz nie jest obsługiwany","This key is not supported","Diese Taste wird nicht unterstützt","Esta tecla no es compatible","Cette touche n’est pas prise en charge","Эта клавиша не поддерживается","Ця клавіша не підтримується"],
["Ten skrót jest zajęty przez inny program","This shortcut is taken by another program","Dieses Tastenkürzel wird von einem anderen Programm verwendet","Este atajo lo usa otro programa","Ce raccourci est utilisé par un autre programme","Это сочетание занято другой программой","Це сполучення зайняте іншою програмою"],
["Ten skrót jest już używany","This shortcut is already in use","Dieses Tastenkürzel wird bereits verwendet","Este atajo ya está en uso","Ce raccourci est déjà utilisé","Это сочетание уже используется","Це сполучення вже використовується"],
["Styl","Style","Stil","Estilo","Style","Стиль","Стиль"],
["Krzyż","Cross","Kreuz","Cruz","Croix","Крест","Хрест"],
["Litera T","T shape","T-Form","Forma de T","Forme en T","Т-образный","Т-подібний"],
["Okrąg","Circle","Kreis","Círculo","Cercle","Круг","Коло"],
["Kolor","Colour","Farbe","Color","Couleur","Цвет","Колір"],
["Własny kolor","Custom colour","Eigene Farbe","Color personalizado","Couleur personnalisée","Свой цвет","Власний колір"],
["Długość","Length","Länge","Longitud","Longueur","Длина","Довжина"],
["Grubość","Thickness","Dicke","Grosor","Épaisseur","Толщина","Товщина"],
["Przerwa","Gap","Abstand","Separación","Espace","Зазор","Проміжок"],
["Kropka","Dot","Punkt","Punto","Point","Точка","Крапка"],
["Obrys","Outline","Kontur","Contorno","Contour","Контур","Контур"],
["Przezroczystość","Opacity","Deckkraft","Opacidad","Opacité","Прозрачность","Прозорість"],
["Przesunięcie X","Offset X","Versatz X","Desplazamiento X","Décalage X","Сдвиг X","Зсув X"],
["Przesunięcie Y","Offset Y","Versatz Y","Desplazamiento Y","Décalage Y","Сдвиг Y","Зсув Y"],
["Kompensacja rozciągnięcia","Stretch compensation","Streckungsausgleich","Compensación de estiramiento","Compensation d’étirement","Компенсация растяжения","Компенсація розтягнення"],
["Poświata","Glow","Glow","Brillo","Halo","Свечение","Світіння"],
["Kolor poświaty","Glow colour","Glow-Farbe","Color del brillo","Couleur du halo","Цвет свечения","Колір світіння"],
["Poświata w kolorze celownika","Glow in the crosshair colour","Glow in der Farbe des Fadenkreuzes","Brillo del color de la mira","Halo de la couleur du viseur","Свечение цвета прицела","Світіння кольору прицілу"],
["Animacja","Animation","Animation","Animación","Animation","Анимация","Анімація"],
["Brak","None","Keine","Ninguna","Aucune","Нет","Немає"],
["Pulsacja","Pulse","Pulsieren","Pulso","Pulsation","Пульсация","Пульсація"],
["Obrót","Rotation","Drehung","Rotación","Rotation","Вращение","Обертання"],
["Mruganie","Blink","Blinken","Parpadeo","Clignotement","Мигание","Миготіння"],
["Tęcza","Rainbow","Regenbogen","Arcoíris","Arc-en-ciel","Радуга","Веселка"],
["Prędkość animacji","Animation speed","Animationsgeschwindigkeit","Velocidad de animación","Vitesse d’animation","Скорость анимации","Швидкість анімації"],

/* ---- profile ---- */
["Nowy","New","Neu","Nuevo","Nouveau","Новый","Новий"],
["Nadpisz","Overwrite","Überschreiben","Sobrescribir","Écraser","Перезаписать","Перезаписати"],
["Zacznij od czystego celownika","Start from a clean crosshair","Mit leerem Fadenkreuz beginnen","Empezar con una mira limpia","Repartir d’un viseur vierge","Начать с чистого прицела","Почати з чистого прицілу"],
["Zapisz obecny celownik jako nowy profil","Save the current crosshair as a new profile","Aktuelles Fadenkreuz als neues Profil speichern","Guardar la mira actual como nuevo perfil","Enregistrer le viseur actuel comme nouveau profil","Сохранить текущий прицел как новый профиль","Зберегти поточний приціл як новий профіль"],
[": czysty celownik ·",": clean crosshair ·",": leeres Fadenkreuz ·",": mira limpia ·",": viseur vierge ·",": чистый прицел ·",": чистий приціл ·"],
[": jako nowy profil ·",": as a new profile ·",": als neues Profil ·",": como nuevo perfil ·",": comme nouveau profil ·",": как новый профиль ·",": як новий профіль ·"],
[": aktualizuje aktywny profil",": updates the active profile",": aktualisiert das aktive Profil",": actualiza el perfil activo",": met à jour le profil actif",": обновляет активный профиль",": оновлює активний профіль"],
["Profil","Profile","Profil","Perfil","Profil","Профиль","Профіль"],
["Profil:","Profile:","Profil:","Perfil:","Profil :","Профиль:","Профіль:"],
["Brak aktywnego profilu","No active profile","Kein aktives Profil","Ningún perfil activo","Aucun profil actif","Нет активного профиля","Немає активного профілю"],
["Niezapisane zmiany","Unsaved changes","Nicht gespeicherte Änderungen","Cambios sin guardar","Modifications non enregistrées","Несохранённые изменения","Незбережені зміни"],
["Zastąp profil „{#0}” obecnymi ustawieniami","Replace profile “{#0}” with the current settings","Profil „{#0}“ durch die aktuellen Einstellungen ersetzen","Reemplazar el perfil «{#0}» con la configuración actual","Remplacer le profil « {#0} » par les réglages actuels","Заменить профиль «{#0}» текущими настройками","Замінити профіль «{#0}» поточними налаштуваннями"],
["Najpierw wybierz profil w zakładce Profiles","First choose a profile in the Profiles tab","Wähle zuerst im Tab „Profile“ ein Profil aus","Primero elige un perfil en la pestaña Perfiles","Choisis d’abord un profil dans l’onglet Profils","Сначала выберите профиль на вкладке «Профили»","Спочатку виберіть профіль на вкладці «Профілі»"],
["Zapisz jako nowy profil","Save as a new profile","Als neues Profil speichern","Guardar como nuevo perfil","Enregistrer comme nouveau profil","Сохранить как новый профиль","Зберегти як новий профіль"],
["Obecny celownik zostanie zapisany jako osobny profil.","The current crosshair will be saved as a separate profile.","Das aktuelle Fadenkreuz wird als eigenes Profil gespeichert.","La mira actual se guardará como un perfil independiente.","Le viseur actuel sera enregistré comme profil distinct.","Текущий прицел будет сохранён как отдельный профиль.","Поточний приціл буде збережено як окремий профіль."],
["Podaj nazwę profilu","Enter a profile name","Gib einen Profilnamen ein","Escribe un nombre de perfil","Saisis un nom de profil","Введите имя профиля","Введіть назву профілю"],
["Profil o takiej nazwie już istnieje","A profile with this name already exists","Ein Profil mit diesem Namen existiert bereits","Ya existe un perfil con ese nombre","Un profil portant ce nom existe déjà","Профиль с таким именем уже существует","Профіль з такою назвою вже існує"],
["Nowa nazwa dla profilu „{#0}”.","New name for the profile “{#0}”.","Neuer Name für das Profil „{#0}“.","Nuevo nombre para el perfil «{#0}».","Nouveau nom pour le profil « {#0} ».","Новое имя для профиля «{#0}».","Нова назва для профілю «{#0}»."],
["Odrzucić zmiany?","Discard changes?","Änderungen verwerfen?","¿Descartar los cambios?","Abandonner les modifications ?","Отменить изменения?","Скасувати зміни?"],
["Odrzuć i przełącz","Discard and switch","Verwerfen und wechseln","Descartar y cambiar","Abandonner et changer","Отменить и переключить","Скасувати й перемкнути"],
["Profil „{#0}” ma niezapisane zmiany. Jeśli przełączysz profil, zostaną utracone.","Profile “{#0}” has unsaved changes. If you switch profiles they will be lost.","Das Profil „{#0}“ hat nicht gespeicherte Änderungen. Beim Wechseln gehen sie verloren.","El perfil «{#0}» tiene cambios sin guardar. Si cambias de perfil se perderán.","Le profil « {#0} » a des modifications non enregistrées. Elles seront perdues si tu changes de profil.","В профиле «{#0}» есть несохранённые изменения. При переключении они будут потеряны.","У профілі «{#0}» є незбережені зміни. Під час перемикання їх буде втрачено."],
["Zacząć od nowa?","Start over?","Neu beginnen?","¿Empezar de nuevo?","Recommencer ?","Начать заново?","Почати заново?"],
["Zacznij od nowa","Start over","Neu beginnen","Empezar de nuevo","Recommencer","Начать заново","Почати заново"],
["Obecny celownik ma niezapisane zmiany. Zostaną utracone.","The current crosshair has unsaved changes. They will be lost.","Das aktuelle Fadenkreuz hat nicht gespeicherte Änderungen. Sie gehen verloren.","La mira actual tiene cambios sin guardar. Se perderán.","Le viseur actuel a des modifications non enregistrées. Elles seront perdues.","В текущем прицеле есть несохранённые изменения. Они будут потеряны.","У поточному прицілі є незбережені зміни. Їх буде втрачено."],
["Nowy, czysty celownik","New, clean crosshair","Neues, leeres Fadenkreuz","Nueva mira limpia","Nouveau viseur vierge","Новый чистый прицел","Новий чистий приціл"],
["Włączono profil „{#0}”","Profile “{#0}” enabled","Profil „{#0}“ aktiviert","Perfil «{#0}» activado","Profil « {#0} » activé","Профиль «{#0}» включён","Профіль «{#0}» увімкнено"],
["Zapisano profil „{#0}”","Profile “{#0}” saved","Profil „{#0}“ gespeichert","Perfil «{#0}» guardado","Profil « {#0} » enregistré","Профиль «{#0}» сохранён","Профіль «{#0}» збережено"],
["Nadpisano profil „{#0}”","Profile “{#0}” overwritten","Profil „{#0}“ überschrieben","Perfil «{#0}» sobrescrito","Profil « {#0} » écrasé","Профиль «{#0}» перезаписан","Профіль «{#0}» перезаписано"],
["Wczytano „{#0}”","Loaded “{#0}”","„{#0}“ geladen","«{#0}» cargado","« {#0} » chargé","«{#0}» загружен","«{#0}» завантажено"],
["Skopiowano kod profilu „{#0}”","Copied the code of profile “{#0}”","Code des Profils „{#0}“ kopiert","Código del perfil «{#0}» copiado","Code du profil « {#0} » copié","Код профиля «{#0}» скопирован","Код профілю «{#0}» скопійовано"],
["Zaimportowano profil „{#0}”","Imported profile “{#0}”","Profil „{#0}“ importiert","Perfil «{#0}» importado","Profil « {#0} » importé","Профиль «{#0}» импортирован","Профіль «{#0}» імпортовано"],
["Usunięto profil „{#0}”","Deleted profile “{#0}”","Profil „{#0}“ gelöscht","Perfil «{#0}» eliminado","Profil « {#0} » supprimé","Профиль «{#0}» удалён","Профіль «{#0}» видалено"],
["Usunąć profil?","Delete profile?","Profil löschen?","¿Eliminar el perfil?","Supprimer le profil ?","Удалить профиль?","Видалити профіль?"],
["Profil „{#0}” zostanie trwale usunięty. Tej operacji nie można cofnąć.","Profile “{#0}” will be permanently deleted. This cannot be undone.","Das Profil „{#0}“ wird endgültig gelöscht. Das lässt sich nicht rückgängig machen.","El perfil «{#0}» se eliminará de forma permanente. No se puede deshacer.","Le profil « {#0} » sera supprimé définitivement. Cette action est irréversible.","Профиль «{#0}» будет удалён навсегда. Это действие нельзя отменить.","Профіль «{#0}» буде видалено назавжди. Цю дію не можна скасувати."],
["Kopiuj kod profilu (Premium)","Copy profile code (Premium)","Profilcode kopieren (Premium)","Copiar código del perfil (Premium)","Copier le code du profil (Premium)","Копировать код профиля (Premium)","Копіювати код профілю (Premium)"],
["W schowku nie ma kodu profilu ICEE","The clipboard has no ICEE profile code","In der Zwischenablage ist kein ICEE-Profilcode","El portapapeles no contiene un código de perfil ICEE","Le presse-papiers ne contient aucun code de profil ICEE","В буфере обмена нет кода профиля ICEE","У буфері обміну немає коду профілю ICEE"],
["Kod profilu jest uszkodzony","The profile code is corrupted","Der Profilcode ist beschädigt","El código del perfil está dañado","Le code du profil est corrompu","Код профиля повреждён","Код профілю пошкоджено"],
["Nie można odczytać schowka","Could not read the clipboard","Die Zwischenablage konnte nicht gelesen werden","No se pudo leer el portapapeles","Impossible de lire le presse-papiers","Не удалось прочитать буфер обмена","Не вдалося прочитати буфер обміну"],
["Nie udało się skopiować do schowka","Could not copy to the clipboard","Kopieren in die Zwischenablage fehlgeschlagen","No se pudo copiar al portapapeles","Impossible de copier dans le presse-papiers","Не удалось скопировать в буфер обмена","Не вдалося скопіювати в буфер обміну"],
["aktywny","active","aktiv","activo","actif","активен","активний"],
["Wczytaj","Load","Laden","Cargar","Charger","Загрузить","Завантажити"],
["Użyj","Use","Verwenden","Usar","Utiliser","Использовать","Використати"],
["Nie masz jeszcze profili.","You don’t have any profiles yet.","Du hast noch keine Profile.","Aún no tienes perfiles.","Tu n’as pas encore de profils.","У вас пока нет профилей.","У вас ще немає профілів."],
["Ustaw celownik w zakładce Crosshair i zapisz go przyciskiem „Zapisz”.","Set up a crosshair in the Crosshair tab and save it with the “Save” button.","Stelle im Tab „Fadenkreuz“ ein Fadenkreuz ein und speichere es mit „Speichern“.","Configura una mira en la pestaña Mira y guárdala con el botón «Guardar».","Configure un viseur dans l’onglet Viseur et enregistre-le avec le bouton « Enregistrer ».","Настройте прицел на вкладке «Прицел» и сохраните его кнопкой «Сохранить».","Налаштуйте приціл на вкладці «Приціл» і збережіть його кнопкою «Зберегти»."],
["{#0} profil","{#0} profile","{#0} Profil","{#0} perfil","{#0} profil","Профилей: {#0}","Профілів: {#0}"],
["{#0} profili","{#0} profiles","{#0} Profile","{#0} perfiles","{#0} profils","Профилей: {#0}","Профілів: {#0}"],
["{#0} / {#1} profili (wersja darmowa)","{#0} / {#1} profiles (free version)","{#0} / {#1} Profile (kostenlose Version)","{#0} / {#1} perfiles (versión gratuita)","{#0} / {#1} profils (version gratuite)","Профилей: {#0} / {#1} (бесплатная версия)","Профілів: {#0} / {#1} (безкоштовна версія)"],

/* ---- skróty profili ---- */
["Skróty profili","Profile shortcuts","Profil-Tastenkürzel","Atajos de perfil","Raccourcis de profil","Горячие клавиши профилей","Гарячі клавіші профілів"],
["+ Dodaj skrót","+ Add shortcut","+ Tastenkürzel hinzufügen","+ Añadir atajo","+ Ajouter un raccourci","+ Добавить сочетание","+ Додати сполучення"],
["Nie masz jeszcze skrótów. Dodaj skrót, ustaw klawisz i wybierz profil celownika, który ma się pokazać.","You don’t have any shortcuts yet. Add one, set a key and choose the crosshair profile it should show.","Du hast noch keine Tastenkürzel. Füge eines hinzu, lege eine Taste fest und wähle das Fadenkreuz-Profil, das erscheinen soll.","Aún no tienes atajos. Añade uno, elige una tecla y selecciona el perfil de mira que debe mostrarse.","Tu n’as pas encore de raccourcis. Ajoutes-en un, choisis une touche et le profil de viseur à afficher.","У вас пока нет сочетаний. Добавьте сочетание, задайте клавишу и выберите профиль прицела, который нужно показать.","У вас ще немає сполучень. Додайте сполучення, задайте клавішу та виберіть профіль прицілу, який потрібно показати."],
["Ustaw klawisz","Set key","Taste festlegen","Elegir tecla","Définir la touche","Задать клавишу","Задати клавішу"],
["brak klawisza","no key","keine Taste","sin tecla","aucune touche","нет клавиши","немає клавіші"],
["brak profilu","no profile","kein Profil","sin perfil","aucun profil","нет профиля","немає профілю"],
["zajęty przez inny program","taken by another program","von anderem Programm belegt","usado por otro programa","utilisé par un autre programme","занят другой программой","зайнято іншою програмою"],
["— wybierz profil —","— choose a profile —","— Profil wählen —","— elige un perfil —","— choisis un profil —","— выберите профиль —","— виберіть профіль —"],
["Test: pokaż ten celownik","Test: show this crosshair","Test: dieses Fadenkreuz anzeigen","Prueba: mostrar esta mira","Test : afficher ce viseur","Тест: показать этот прицел","Тест: показати цей приціл"],
["Usuń skrót","Delete shortcut","Tastenkürzel löschen","Eliminar atajo","Supprimer le raccourci","Удалить сочетание","Видалити сполучення"],

/* ---- edytor ---- */
["Warstwy","Layers","Ebenen","Capas","Calques","Слои","Шари"],
["+ Nowa warstwa rysunku","+ New drawing layer","+ Neue Zeichenebene","+ Nueva capa de dibujo","+ Nouveau calque de dessin","+ Новый слой рисунка","+ Новий шар малюнка"],
["+ Przywróć celownik podstawowy","+ Restore the basic crosshair","+ Standard-Fadenkreuz wiederherstellen","+ Restaurar la mira básica","+ Restaurer le viseur de base","+ Вернуть базовый прицел","+ Повернути базовий приціл"],
["Celownik podstawowy","Basic crosshair","Standard-Fadenkreuz","Mira básica","Viseur de base","Базовый прицел","Базовий приціл"],
["Duplikuj warstwę","Duplicate layer","Ebene duplizieren","Duplicar capa","Dupliquer le calque","Дублировать слой","Дублювати шар"],
["Usuń warstwę (Delete)","Delete layer (Delete)","Ebene löschen (Entf)","Eliminar capa (Supr)","Supprimer le calque (Suppr)","Удалить слой (Delete)","Видалити шар (Delete)"],
["Przeciągnij, aby zmienić kolejność","Drag to reorder","Zum Umsortieren ziehen","Arrastra para reordenar","Fais glisser pour réordonner","Перетащите, чтобы изменить порядок","Перетягніть, щоб змінити порядок"],
["Cofnij (Ctrl+Z)","Undo (Ctrl+Z)","Rückgängig (Strg+Z)","Deshacer (Ctrl+Z)","Annuler (Ctrl+Z)","Отменить (Ctrl+Z)","Скасувати (Ctrl+Z)"],
["Ponów (Ctrl+Y)","Redo (Ctrl+Y)","Wiederholen (Strg+Y)","Rehacer (Ctrl+Y)","Rétablir (Ctrl+Y)","Повторить (Ctrl+Y)","Повторити (Ctrl+Y)"],
["Przybliż","Zoom in","Vergrößern","Acercar","Zoom avant","Приблизить","Наблизити"],
["Oddal","Zoom out","Verkleinern","Alejar","Zoom arrière","Отдалить","Віддалити"],
["Resetuj widok (0)","Reset view (0)","Ansicht zurücksetzen (0)","Restablecer vista (0)","Réinitialiser la vue (0)","Сбросить вид (0)","Скинути вигляд (0)"],
["Scroll: zoom · Spacja / środkowy przycisk: przesuwanie · 0: reset","Scroll: zoom · Space / middle button: pan · 0: reset","Scrollen: Zoom · Leertaste / mittlere Taste: Verschieben · 0: Zurücksetzen","Rueda: zoom · Espacio / botón central: mover · 0: restablecer","Molette : zoom · Espace / bouton central : déplacer · 0 : réinitialiser","Колесо: масштаб · Пробел / средняя кнопка: перемещение · 0: сброс","Коліщатко: масштаб · Пробіл / середня кнопка: переміщення · 0: скидання"],
["1 piksel = {#0} px · Zoom {#1}","1 pixel = {#0} px · Zoom {#1}","1 Pixel = {#0} px · Zoom {#1}","1 píxel = {#0} px · Zoom {#1}","1 pixel = {#0} px · Zoom {#1}","1 пиксель = {#0} px · Масштаб {#1}","1 піксель = {#0} px · Масштаб {#1}"],
["1 kratka = {#0} px · Zoom {#1}","1 square = {#0} px · Zoom {#1}","1 Kästchen = {#0} px · Zoom {#1}","1 cuadro = {#0} px · Zoom {#1}","1 carreau = {#0} px · Zoom {#1}","1 клетка = {#0} px · Масштаб {#1}","1 клітинка = {#0} px · Масштаб {#1}"],
["Przesuń","Move","Verschieben","Mover","Déplacer","Переместить","Перемістити"],
["Przesuń (V)","Move (V)","Verschieben (V)","Mover (V)","Déplacer (V)","Переместить (V)","Перемістити (V)"],
["Rysuj","Draw","Zeichnen","Dibujar","Dessiner","Рисовать","Малювати"],
["Rysuj (B)","Draw (B)","Zeichnen (B)","Dibujar (B)","Dessiner (B)","Рисовать (B)","Малювати (B)"],
["Gumka","Eraser","Radierer","Borrador","Gomme","Ластик","Гумка"],
["Gumka (E)","Eraser (E)","Radierer (E)","Borrador (E)","Gomme (E)","Ластик (E)","Гумка (E)"],
["Obraz","Image","Bild","Imagen","Image","Изображение","Зображення"],
["Prostokąt","Rectangle","Rechteck","Rectángulo","Rectangle","Прямоугольник","Прямокутник"],
["Tekst","Text","Text","Texto","Texte","Текст","Текст"],
["Rysunek","Drawing","Zeichnung","Dibujo","Dessin","Рисунок","Малюнок"],
["Rysunek {#0}","Drawing {#0}","Zeichnung {#0}","Dibujo {#0}","Dessin {#0}","Рисунок {#0}","Малюнок {#0}"],
["Obraz {#0}","Image {#0}","Bild {#0}","Imagen {#0}","Image {#0}","Изображение {#0}","Зображення {#0}"],
["Prostokąt {#0}","Rectangle {#0}","Rechteck {#0}","Rectángulo {#0}","Rectangle {#0}","Прямоугольник {#0}","Прямокутник {#0}"],
["Okrąg {#0}","Circle {#0}","Kreis {#0}","Círculo {#0}","Cercle {#0}","Круг {#0}","Коло {#0}"],
["Tekst {#0}","Text {#0}","Text {#0}","Texto {#0}","Texte {#0}","Текст {#0}","Текст {#0}"],
["Dodaj: {0}","Add: {0}","Hinzufügen: {0}","Añadir: {0}","Ajouter : {0}","Добавить: {0}","Додати: {0}"],
["Kliknij element, aby go zaznaczyć, i przeciągnij, aby przesunąć","Click an item to select it and drag to move it","Element anklicken, um es auszuwählen, und ziehen, um es zu verschieben","Haz clic en un elemento para seleccionarlo y arrástralo para moverlo","Clique sur un élément pour le sélectionner et fais-le glisser pour le déplacer","Щёлкните элемент, чтобы выбрать его, и перетащите, чтобы переместить","Клацніть елемент, щоб вибрати його, і перетягніть, щоб перемістити"],
["Rysuj na płótnie (warstwa: {0})","Draw on the canvas (layer: {0})","Auf der Leinwand zeichnen (Ebene: {0})","Dibuja en el lienzo (capa: {0})","Dessine sur la toile (calque : {0})","Рисуйте на холсте (слой: {0})","Малюйте на полотні (шар: {0})"],
["Gumka: klikaj lub przeciągaj po rysunku","Eraser: click or drag over the drawing","Radierer: klicken oder über die Zeichnung ziehen","Borrador: haz clic o arrastra sobre el dibujo","Gomme : clique ou fais glisser sur le dessin","Ластик: щёлкайте или проводите по рисунку","Гумка: клацайте або проводьте по малюнку"],
["Nic nie jest zaznaczone. Wybierz warstwę albo dodaj nową z paska narzędzi (np. Rysuj).","Nothing is selected. Pick a layer or add a new one from the toolbar (e.g. Draw).","Nichts ist ausgewählt. Wähle eine Ebene oder füge in der Werkzeugleiste eine neue hinzu (z. B. Zeichnen).","No hay nada seleccionado. Elige una capa o añade una nueva desde la barra de herramientas (p. ej. Dibujar).","Rien n’est sélectionné. Choisis un calque ou ajoutes-en un depuis la barre d’outils (p. ex. Dessiner).","Ничего не выбрано. Выберите слой или добавьте новый на панели инструментов (например, «Рисовать»).","Нічого не вибрано. Виберіть шар або додайте новий на панелі інструментів (наприклад, «Малювати»)."],
["To celownik z zakładki Crosshair (styl, kolor, rozmiar). Możesz go usunąć i narysować własny od zera. Przywrócisz go przyciskiem w panelu warstw.","This is the crosshair from the Crosshair tab (style, colour, size). You can delete it and draw your own from scratch. Restore it with the button in the layers panel.","Das ist das Fadenkreuz aus dem Tab „Fadenkreuz“ (Stil, Farbe, Größe). Du kannst es löschen und ein eigenes von Grund auf zeichnen. Wiederherstellen kannst du es mit der Schaltfläche im Ebenen-Panel.","Es la mira de la pestaña Mira (estilo, color, tamaño). Puedes eliminarla y dibujar la tuya desde cero. Podrás restaurarla con el botón del panel de capas.","C’est le viseur de l’onglet Viseur (style, couleur, taille). Tu peux le supprimer et dessiner le tien de zéro. Tu le restaureras avec le bouton du panneau des calques.","Это прицел с вкладки «Прицел» (стиль, цвет, размер). Его можно удалить и нарисовать свой с нуля. Вернуть его можно кнопкой на панели слоёв.","Це приціл із вкладки «Приціл» (стиль, колір, розмір). Його можна видалити й намалювати свій із нуля. Повернути його можна кнопкою на панелі шарів."],
["Zmień jego ustawienia","Change its settings","Einstellungen ändern","Cambiar sus ajustes","Modifier ses réglages","Изменить его настройки","Змінити його налаштування"],
["Usuń celownik podstawowy","Delete the basic crosshair","Standard-Fadenkreuz löschen","Eliminar la mira básica","Supprimer le viseur de base","Удалить базовый прицел","Видалити базовий приціл"],
["Animacja celowania","Aiming animation","Zielanimation","Animación de apuntado","Animation de visée","Анимация прицеливания","Анімація прицілювання"],
["Gdy w grze przytrzymasz wybrany przycisk myszy, cały celownik płynnie przejdzie do stanu poniżej, a po puszczeniu wróci do normalnego. Celownik musi być widoczny na ekranie.","When you hold the chosen mouse button in the game, the whole crosshair smoothly changes to the state below and returns to normal when you let go. The crosshair must be visible on screen.","Wenn du im Spiel die gewählte Maustaste hältst, wechselt das gesamte Fadenkreuz weich in den unten eingestellten Zustand und kehrt beim Loslassen zurück. Das Fadenkreuz muss auf dem Bildschirm sichtbar sein.","Al mantener pulsado en el juego el botón del ratón elegido, toda la mira pasa suavemente al estado indicado abajo y vuelve a la normalidad al soltarlo. La mira debe estar visible en pantalla.","Quand tu maintiens le bouton de souris choisi en jeu, tout le viseur passe en douceur à l’état ci-dessous puis revient à la normale au relâchement. Le viseur doit être visible à l’écran.","Когда в игре вы удерживаете выбранную кнопку мыши, весь прицел плавно переходит в состояние ниже, а после отпускания возвращается в обычное. Прицел должен быть виден на экране.","Коли в грі ви утримуєте вибрану кнопку миші, увесь приціл плавно переходить у стан нижче, а після відпускання повертається до звичайного. Приціл має бути видимим на екрані."],
["Włącz animację","Enable animation","Animation aktivieren","Activar animación","Activer l’animation","Включить анимацию","Увімкнути анімацію"],
["Przycisk myszy","Mouse button","Maustaste","Botón del ratón","Bouton de la souris","Кнопка мыши","Кнопка миші"],
["Prawy","Right","Rechts","Derecho","Droit","Правая","Права"],
["Lewy","Left","Links","Izquierdo","Gauche","Левая","Ліва"],
["Środkowy","Middle","Mitte","Central","Milieu","Средняя","Середня"],
["Rozmiar","Size","Größe","Tamaño","Taille","Размер","Розмір"],
["Płynność","Smoothness","Weichheit","Suavidad","Fluidité","Плавность","Плавність"],
["Liniowo","Linear","Linear","Lineal","Linéaire","Линейно","Лінійно"],
["Łagodnie","Smooth","Sanft","Suave","Doux","Плавно","Плавно"],
["Sprężyście","Springy","Federnd","Elástico","Élastique","Упруго","Пружно"],
["Czas przejścia","Transition time","Übergangszeit","Tiempo de transición","Durée de transition","Время перехода","Час переходу"],
["Przytrzymaj, aby podejrzeć","Hold to preview","Zum Ansehen gedrückt halten","Mantén pulsado para previsualizar","Maintiens pour prévisualiser","Удерживайте для просмотра","Утримуйте для перегляду"],
["Wykrywanie przycisku myszy w grze wymaga modułu uiohook-napi. W folderze projektu uruchom „npm install” i zrestartuj ICEE.","Detecting the mouse button in game requires the uiohook-napi module. Run “npm install” in the project folder and restart ICEE.","Für die Erkennung der Maustaste im Spiel wird das Modul uiohook-napi benötigt. Führe im Projektordner „npm install“ aus und starte ICEE neu.","Detectar el botón del ratón en el juego requiere el módulo uiohook-napi. Ejecuta «npm install» en la carpeta del proyecto y reinicia ICEE.","La détection du bouton de la souris en jeu nécessite le module uiohook-napi. Exécute « npm install » dans le dossier du projet et redémarre ICEE.","Для определения кнопки мыши в игре нужен модуль uiohook-napi. Выполните «npm install» в папке проекта и перезапустите ICEE.","Для визначення кнопки миші в грі потрібен модуль uiohook-napi. Виконайте «npm install» у теці проєкту та перезапустіть ICEE."],
["Kolor pędzla","Brush colour","Pinselfarbe","Color del pincel","Couleur du pinceau","Цвет кисти","Колір пензля"],
["Pędzel","Brush","Pinsel","Pincel","Pinceau","Кисть","Пензель"],
["Rozmiar piksela","Pixel size","Pixelgröße","Tamaño del píxel","Taille du pixel","Размер пикселя","Розмір пікселя"],
["Wyczyść rysunek","Clear drawing","Zeichnung leeren","Borrar dibujo","Effacer le dessin","Очистить рисунок","Очистити малюнок"],
["Szerokość","Width","Breite","Anchura","Largeur","Ширина","Ширина"],
["Wysokość","Height","Höhe","Altura","Hauteur","Высота","Висота"],
["Promień","Radius","Radius","Radio","Rayon","Радиус","Радіус"],
["Zmień obraz","Change image","Bild ändern","Cambiar imagen","Changer l’image","Сменить изображение","Змінити зображення"],
["Kształt","Shape","Form","Forma","Forme","Фигура","Фігура"],
["Wypełniony","Filled","Gefüllt","Relleno","Rempli","Заливка","Заливка"],
["Grubość obrysu","Outline thickness","Konturstärke","Grosor del contorno","Épaisseur du contour","Толщина контура","Товщина контуру"],
["Treść","Content","Inhalt","Contenido","Contenu","Текст","Текст"],
["Pozycja","Position","Position","Posición","Position","Позиция","Позиція"],
["Skala","Scale","Skalierung","Escala","Échelle","Масштаб","Масштаб"],
["Nie udało się wczytać obrazu","Could not load the image","Das Bild konnte nicht geladen werden","No se pudo cargar la imagen","Impossible de charger l’image","Не удалось загрузить изображение","Не вдалося завантажити зображення"],

/* ---- nowości (domyślne) ---- */
["Witaj w ICEE","Welcome to ICEE","Willkommen bei ICEE","Bienvenido a ICEE","Bienvenue dans ICEE","Добро пожаловать в ICEE","Ласкаво просимо до ICEE"],
["Ustaw własny celownik, zapisuj profile i przełączaj je skrótami klawiszowymi.","Set up your own crosshair, save profiles and switch between them with keyboard shortcuts.","Stelle dein eigenes Fadenkreuz ein, speichere Profile und wechsle per Tastenkürzel zwischen ihnen.","Configura tu propia mira, guarda perfiles y cámbialos con atajos de teclado.","Configure ton propre viseur, enregistre des profils et passe de l’un à l’autre avec des raccourcis clavier.","Настройте собственный прицел, сохраняйте профили и переключайтесь между ними горячими клавишами.","Налаштуйте власний приціл, зберігайте профілі та перемикайтеся між ними гарячими клавішами."],
["ICEE Premium","ICEE Premium","ICEE Premium","ICEE Premium","ICEE Premium","ICEE Premium","ICEE Premium"],
["Edytor zaawansowany z warstwami, animacja celowania (ADS), poświata i animacje, bez limitu profili i skrótów oraz eksport profili. Klucz aktywujesz w zakładce License.","Advanced editor with layers, aiming animation (ADS), glow and animations, unlimited profiles and shortcuts, and profile export. Activate your key in the License tab.","Erweiterter Editor mit Ebenen, Zielanimation (ADS), Glow und Animationen, unbegrenzte Profile und Tastenkürzel sowie Profil-Export. Den Schlüssel aktivierst du im Tab „Lizenz“.","Editor avanzado con capas, animación de apuntado (ADS), brillo y animaciones, perfiles y atajos ilimitados y exportación de perfiles. Activa tu clave en la pestaña Licencia.","Éditeur avancé avec calques, animation de visée (ADS), halo et animations, profils et raccourcis illimités et export de profils. Active ta clé dans l’onglet Licence.","Расширенный редактор со слоями, анимация прицеливания (ADS), свечение и анимации, неограниченное число профилей и горячих клавиш, а также экспорт профилей. Ключ активируется на вкладке «Лицензия».","Розширений редактор із шарами, анімація прицілювання (ADS), світіння й анімації, необмежена кількість профілів і гарячих клавіш та експорт профілів. Ключ активується на вкладці «Ліцензія»."]
/* ---- praca w tle ---- */
["Działanie w tle", "Background mode", "Hintergrundbetrieb", "Modo en segundo plano", "Mode arrière-plan", "Работа в фоне", "Робота у фоні"],
["Działaj w tle po zamknięciu okna", "Keep running in background when closed", "Nach dem Schließen im Hintergrund weiterlaufen", "Seguir en segundo plano al cerrar la ventana", "Continuer en arrière-plan à la fermeture", "Работать в фоне после закрытия окна", "Працювати у фоні після закриття вікна"],
["Uruchamiaj z Windows", "Start with Windows", "Mit Windows starten", "Iniciar con Windows", "Lancer avec Windows", "Запускать вместе с Windows", "Запускати разом із Windows"],
["ICEE zostaje w zasobniku systemowym obok zegara. Celownik i skróty klawiszowe działają dalej. Aby zamknąć całkowicie, kliknij ikonę prawym przyciskiem i wybierz „Zamknij ICEE”.", "ICEE stays in the system tray next to the clock. The crosshair and hotkeys keep working. To quit completely, right-click the tray icon and choose “Quit ICEE”.", "ICEE bleibt im Infobereich neben der Uhr. Fadenkreuz und Tastenkürzel funktionieren weiter. Zum vollständigen Beenden klicke mit der rechten Maustaste auf das Symbol und wähle „ICEE beenden“.", "ICEE permanece en la bandeja del sistema junto al reloj. La mira y los atajos siguen funcionando. Para cerrarlo del todo, haz clic derecho en el icono y elige «Salir de ICEE».", "ICEE reste dans la zone de notification à côté de l’horloge. Le viseur et les raccourcis continuent de fonctionner. Pour quitter complètement, faites un clic droit sur l’icône et choisissez « Quitter ICEE ».", "ICEE остаётся в системном трее рядом с часами. Прицел и горячие клавиши продолжают работать. Чтобы закрыть полностью, нажмите правой кнопкой на значок и выберите «Выйти из ICEE».", "ICEE залишається в системному треї поруч із годинником. Приціл і гарячі клавіші продовжують працювати. Щоб закрити повністю, натисніть правою кнопкою на значок і виберіть «Вийти з ICEE»."],
["Otwórz ICEE", "Open ICEE", "ICEE öffnen", "Abrir ICEE", "Ouvrir ICEE", "Открыть ICEE", "Відкрити ICEE"],
["Celownik na ekranie", "Crosshair on screen", "Fadenkreuz auf dem Bildschirm", "Mira en pantalla", "Viseur à l’écran", "Прицел на экране", "Приціл на екрані"],
["Zamknij ICEE", "Quit ICEE", "ICEE beenden", "Salir de ICEE", "Quitter ICEE", "Выйти из ICEE", "Вийти з ICEE"],
["ICEE działa w tle. Kliknij ikonę w zasobniku, aby otworzyć okno.", "ICEE is running in the background. Click the tray icon to open the window.", "ICEE läuft im Hintergrund. Klicke auf das Symbol im Infobereich, um das Fenster zu öffnen.", "ICEE se ejecuta en segundo plano. Haz clic en el icono de la bandeja para abrir la ventana.", "ICEE s’exécute en arrière-plan. Cliquez sur l’icône de la zone de notification pour ouvrir la fenêtre.", "ICEE работает в фоне. Нажмите на значок в трее, чтобы открыть окно.", "ICEE працює у фоні. Натисніть на значок у треї, щоб відкрити вікно."],
];

/* ---------- silnik ---------- */
const exact = new Map(), pats = [];
const esc = s => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
ROWS.forEach(r => {
  if (/\{#?\d\}/.test(r[0])) {
    const ix = [];
    const src = esc(r[0]).replace(/\{(#?)(\d)\}/g, (m, raw, d) => { ix.push({ d: +d, raw: !!raw }); return '(.+?)'; });
    pats.push({ re: new RegExp('^' + src + '$'), ix, row: r.slice(1), len: r[0].replace(/\{#?\d\}/g, '').length });
  } else exact.set(r[0], r.slice(1));
});
pats.sort((a, b) => b.len - a.len);

function core(c, lang) {
  const row = exact.get(c);
  if (row) return row[IDX[lang]] || c;
  for (const p of pats) {
    const m = c.match(p.re);
    if (!m) continue;
    const out = p.row[IDX[lang]];
    if (!out) continue;
    const args = [];
    p.ix.forEach((a, i) => { args[a.d] = a.raw ? m[i + 1] : core(m[i + 1], lang); });
    return out.replace(/\{#?(\d)\}/g, (x, d) => args[d] != null ? args[d] : x);
  }
  return c;
}
function tr(s, lang) {
  if (!lang || lang === 'pl' || !IDX.hasOwnProperty(lang)) return s;
  const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!m[2]) return s;
  const r = core(m[2], lang);
  return r === m[2] ? s : m[1] + r + m[3];
}

let lang = 'pl';
try { const v = localStorage.getItem('lang'); if (v && LANGS.some(l => l.c === v)) lang = v; } catch (e) {}
const listeners = [];
const api = {
  LANGS, tr,
  get lang() { return lang; },
  locale() { return (LANGS.find(l => l.c === lang) || LANGS[0]).l; },
  onChange(fn) { listeners.push(fn); },
  set(c) {
    if (!LANGS.some(l => l.c === c)) return;
    lang = c;
    try { localStorage.setItem('lang', c); } catch (e) {}
    if (typeof document !== 'undefined') { document.documentElement.lang = c; walk(document.body); }
    listeners.forEach(f => { try { f(c); } catch (e) {} });
  }
};
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window === 'undefined' || typeof document === 'undefined') return;
window.I18N = api;

/* ---------- DOM: podmiana tekstów i atrybutów (oryginał po polsku jest zapamiętany) ---------- */
const SVGNS = 'http://www.w3.org/2000/svg';
const textRec = new WeakMap();
function skip(n) {
  for (let e = n.nodeType === 1 ? n : n.parentElement; e; e = e.parentElement) {
    const t = e.tagName;
    if (t === 'SCRIPT' || t === 'STYLE' || t === 'TEXTAREA' || t === 'NOSCRIPT' || e.namespaceURI === SVGNS) return true;
    if (e.hasAttribute && e.hasAttribute('data-noi18n')) return true;
    if (t === 'SPAN' && e.parentElement && e.parentElement.classList.contains('nm')) return true;   // nazwy profili wpisane przez użytkownika
  }
  return false;
}
function pText(n) {
  if (skip(n)) return;
  const v = n.nodeValue;
  let rec = textRec.get(n);
  if (!(rec && v === rec.t)) { rec = { o: v, t: v }; textRec.set(n, rec); }
  const out = tr(rec.o, lang);
  rec.t = out;
  if (out !== v) n.nodeValue = out;
}
const ATTRS = ['title', 'placeholder'];
function pAttr(el, a) {
  if (!el.hasAttribute(a) || skip(el)) return;
  const v = el.getAttribute(a), m = el.__i18n || (el.__i18n = {});
  let rec = m[a];
  if (!(rec && v === rec.t)) { rec = { o: v, t: v }; m[a] = rec; }
  const out = tr(rec.o, lang);
  rec.t = out;
  if (out !== v) el.setAttribute(a, out);
}
function walk(root) {
  if (!root) return;
  if (root.nodeType === 3) { pText(root); return; }
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) pText(n);
  const els = root.querySelectorAll('[title],[placeholder]');
  ATTRS.forEach(a => { if (root.hasAttribute(a)) pAttr(root, a); });
  els.forEach(el => ATTRS.forEach(a => pAttr(el, a)));
}
function start() {
  document.documentElement.lang = lang;
  walk(document.body);
  new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === 'characterData') pText(m.target);
      else if (m.type === 'attributes') pAttr(m.target, m.attributeName);
      else m.addedNodes.forEach(n => walk(n));
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
