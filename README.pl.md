<img src="icon.png" width="96" alt="">

# ForgeBot

Zespół agentów AI w terminalu. Każdy bot ma własny model, rolę i pamięć. Boty czytają i zmieniają pliki, uruchamiają komendy, pytają się nawzajem i pracują jednocześnie, a Ty widzisz każdy krok.

[English](README.md)

## Instalacja

macOS i Linux:

```bash
curl -fsSL https://github.com/evilesp/forgebot/releases/latest/download/install.sh | sh
```

Windows (PowerShell):

```powershell
irm https://github.com/evilesp/forgebot/releases/latest/download/install.ps1 | iex
```

Potem otwórz terminal w folderze projektu i wpisz `forgebot`. Nic więcej nie trzeba: ani Node.js, ani Pythona.

## Skąd boty biorą modele

| Źródło | Co zrobić |
|---|---|
| **Lokalne**: Ollama, LM Studio, MLX Studio, Jan, llama.cpp, vLLM i inne | Włącz serwer w tamtym programie. ForgeBot sam go znajdzie. |
| **Subskrypcje**: Claude, ChatGPT, Gemini, Copilot, Cursor, Grok, Qwen i inne | Zainstaluj oficjalny program dostawcy do terminala, potem `/login`. ForgeBot uruchamia ten program i nie widzi Twojego hasła. Obowiązują warunki dostawcy. |
| **Klucze API**: Anthropic, OpenAI, Gemini, OpenRouter, Mistral, DeepSeek, Groq i ok. 20 innych albo dowolny adres zgodny z OpenAI | `/login <dostawca>` |

`/providers` pokazuje wszystkich i oznacza programy, których nie sprawdzono jeszcze na żywo.

## Rozmowa z botami

```
napraw testy                       do wybranego bota
@recenzent sprawdź te zmiany       do innego bota
@ann @bob co myślicie?             do kilku naraz (@all: do wszystkich)
/team dodaj stronę logowania       jeden bot dzieli pracę między pozostałe
!git status                        Twoja własna komenda
```

`/parallel` ustawia, ile botów może pracować jednocześnie. Resztę znajdziesz w `/settings`, a wszystkie komendy w `/help all`. Własne komendy to pliki tekstowe w `~/.forgebot/commands/`.

## Ty decydujesz

| Tryb | Czytanie | Zmiana plików | Komendy |
|---|---|---|---|
| `plan` | tak | nie | nie |
| `ask` (domyślny) | tak | pyta | pyta |
| `edits` | tak | tak | pyta |
| `yolo` | tak | tak | tak |

Dodane i usunięte linie są zielone i czerwone. Długi kod i myślenie modelu zwijają się same, a Ctrl+O pokazuje w całości ostatni zwinięty fragment.

Shift+Tab zmienia tryb, a `/undo` cofa zmianę w pliku. Tryb to zgoda na działanie, nie izolacja: zatwierdzona komenda może wszystko to, co Ty.

## Aktualizacje

ForgeBot aktualizuje się sam z tej strony. Każda aktualizacja jest podpisana, sprawdzona i próbnie uruchomiona, zanim zastąpi starą wersję. W `/settings` możesz wybrać pytanie o zgodę albo je wyłączyć.

## Języki

English, Deutsch, Español, Français, Polski, Português, 中文. Zmiana: `/language`. Tłumaczenia są nowe, więc poprawki są mile widziane w Issues.

## Bot główny i bot komputera

Jeden bot jest główny (na początku `forge`, zmienisz go przez `/main`). Pisz do niego: zrobi zadanie sam albo zleci je temu, kto lepiej pasuje.

Na macOS jest też bot, który steruje programami i oknami. Inne boty zlecają mu to, co trzeba zrobić na ekranie, możesz też pisać do niego wprost. Czyta okna jako tekst i zwykle działa w tle, bez zabierania myszy. Przygotujesz go przez `/computer`: macOS wymaga, żeby pozwolić terminalowi na dostęp w sekcji Dostępność.

Pyta przed pierwszym użyciem każdego programu i za każdym razem, zanim kliknie coś, co wysyła, kupuje, publikuje lub usuwa. To drugie rozpoznaje po napisie na przycisku, więc w ważnych programach patrz, co robi. Terminale, menedżery haseł, pola z hasłami i Ustawienia systemowe są dla niego zamknięte. Esc go zatrzymuje.

## Szukanie w internecie

Boty mogą szukać w internecie i otwierać strony. Działa to od razu, bez klucza, w ramach darmowego limitu Exa. `/search` pozwala użyć własnego klucza Exa, Tavily albo Brave, własnego serwera SearXNG lub wyłączyć szukanie. Boty na subskrypcji korzystają z wyszukiwania swojego programu.

## Prywatność

ForgeBot nie ma kont, telemetrii ani własnego serwera. Twoje wiadomości trafiają tylko do wybranych przez Ciebie modeli. Gdy bot szuka w internecie, szukane słowa trafiają do usługi ustawionej w `/search` (domyślnie Exa), a poza trybem `yolo` najpierw dostajesz pytanie. Jedyne połączenie, które ForgeBot nawiązuje sam, to sprawdzanie aktualizacji na GitHubie. Ustawienia, klucze API i rozmowy zostają w `~/.forgebot`.

## Warto wiedzieć

To pierwsza wersja. Sprawdzono ją na Macu z procesorem Apple. Programy na Windows, Linux i Maki z procesorem Intel są zbudowane tak samo, ale nikt ich jeszcze nie uruchomił, więc zgłaszaj problemy w Issues.

Programy nie są podpisane certyfikatem Apple ani Microsoftu. Jeśli pobierzesz plik przeglądarką zamiast instalatorem, macOS lub Windows może ostrzec przed pierwszym uruchomieniem.

ForgeBot jest darmowy, ale nie jest otwartoźródłowy. Na tej stronie jest program, a nie jego kod. Zobacz [LICENSE.txt](LICENSE.txt) i [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).
