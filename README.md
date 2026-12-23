<img src="icon.png" width="96" alt="">

# ForgeBot

A team of AI agents in your terminal. Every bot has its own model, role and memory. They read and change files, run commands, ask one another, and work at the same time, while you see every step.

[Polski](README.pl.md)

## Install

macOS and Linux:

```bash
curl -fsSL https://github.com/evilesp/forgebot/releases/latest/download/install.sh | sh
```

Windows (PowerShell):

```powershell
irm https://github.com/evilesp/forgebot/releases/latest/download/install.ps1 | iex
```

Then open a terminal in your project folder and type `forgebot`. Nothing else is needed: no Node.js, no Python.

## Where bots get their models

| Source | What to do |
|---|---|
| **Local**: Ollama, LM Studio, MLX Studio, Jan, llama.cpp, vLLM and others | Turn on the server in that program. ForgeBot finds it by itself. |
| **Subscriptions**: Claude, ChatGPT, Gemini, Copilot, Cursor, Grok, Qwen and others | Install the vendor's official command line program, then `/login`. ForgeBot runs that program and never sees your password. The vendor's terms apply. |
| **API keys**: Anthropic, OpenAI, Gemini, OpenRouter, Mistral, DeepSeek, Groq and about 20 more, or any OpenAI-compatible address | `/login <provider>` |

`/providers` lists all of them and marks the programs that have not been tested live yet.

## Talking to bots

```
fix the failing tests              to the selected bot
@reviewer check these changes      to another bot
@ann @bob what do you think?       to several at once (@all: to everyone)
/team add a login page             one bot splits the work between the others
!git status                        your own command
```

`/parallel` sets how many bots may work at the same time. `/settings` holds everything else, `/help all` lists every command. Your own commands are text files in `~/.forgebot/commands/`.

## The main bot and the computer bot

One bot is the main one (`forge` at first, `/main` changes it). Talk to it: it does the work itself or hands it to the teammate whose role fits.

On macOS there is also a bot that controls apps and windows. The others ask it when something has to be done on the screen, and you can write to it directly. It reads windows as text and mostly works in the background, without taking your mouse. `/computer` sets it up: macOS wants you to allow your terminal under Accessibility.

It asks before it uses an app for the first time, and each time before it clicks something that sends, buys, publishes or deletes. That second check goes by the words on the button, so watch what it does in important apps. Terminals, password managers, password fields and System Settings are closed to it. Esc stops it.

## Searching the web

Bots can search the web and open pages. It works right away through Exa's free limit, without a key. `/search` switches to your own Exa, Tavily or Brave key, to your own SearXNG server, or turns search off. Subscription bots use the search of their own program.

## You stay in control

| Mode | Reading | Changing files | Commands |
|---|---|---|---|
| `plan` | yes | no | no |
| `ask` (default) | yes | asks | asks |
| `edits` | yes | yes | asks |
| `yolo` | yes | yes | yes |

New and removed lines are shown in green and red. Long code and the model's thinking collapse by themselves; Ctrl+O shows the last collapsed part in full.

Shift+Tab switches modes and `/undo` takes back a file change. A mode is a permission, not a sandbox: a command you approve can do whatever you can do.

## Updates

ForgeBot updates itself from this page. Each update is signed, checked and test-started before it replaces the old version. In `/settings` you can choose to be asked first, or turn updates off.

## Languages

English, Deutsch, Español, Français, Polski, Português, 中文. Change with `/language`. Translations are new, so corrections are welcome in Issues.

## Privacy

ForgeBot has no account, no telemetry and no server of its own. Your messages go only to the models you choose. When a bot searches the web, the search words go to the service set in `/search` (Exa by default), and outside `yolo` mode you are asked first. The only connection ForgeBot makes by itself is the update check on GitHub. Settings, API keys and conversations stay in `~/.forgebot`.

## Good to know

This is the first version. It was tested on a Mac with Apple silicon. The Windows, Linux and Intel Mac programs are built the same way but have not been run yet, so please report problems in Issues.

The programs are not signed with an Apple or Microsoft certificate. If you download one with a browser instead of the installer, macOS or Windows may warn you before the first start.

ForgeBot is free, but it is not open source. This page holds the program, not its code. See [LICENSE.txt](LICENSE.txt) and [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).
