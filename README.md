<div align="center">

<img src="icon.svg" width="96" alt="Stats Mod icon">

# Shell Shockers Stats Mod

**Match History for Shell Shockers: your kills, deaths and KDR from every match, a live scoreboard, and pictures to share.**

[![Install](https://img.shields.io/badge/Install-Stats%20Mod-0b93bd?style=for-the-badge)](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Stats-Mod/main/Shell-Shockers-Stats-Mod.user.js)
![Version](https://img.shields.io/badge/version-2.0.9-0C576F?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-13ba65?style=for-the-badge)
[![Installs](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fabacus.jasoncameron.dev%2Fget%2Fvirojet-stats-mod%2Finstalls&query=%24.value&label=installs&color=2ea44f&style=for-the-badge)](#privacy)

</div>

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or [Violentmonkey](https://violentmonkey.github.io/)).
2. **[Click to install the Stats Mod](https://raw.githubusercontent.com/Virojet/Shell-Shockers-Stats-Mod/main/Shell-Shockers-Stats-Mod.user.js)**, then press **Install**.
3. Reload Shell Shockers.

It updates by itself.

> [!TIP]
> Not showing in Chrome? Turn on **[Allow User Scripts](https://github.com/Virojet/Shell-Shockers-Better-Hud-Mod#allow-user-scripts)** for Tampermonkey.

## What it does

- **Match History**: the round button after Game Mode on the home screen opens your last 40 matches, with map, mode, server, length, and your kills / deaths / KDR. Filter by mode or map, rename or delete a match, or download the list as JSON or CSV.
- **Every scoreboard**: open a match to see everyone's kills, deaths and KDR by team, and the score in King of the Coop.
- **Live**: in a match, press the key to see the scoreboard as it stands.
- **Pictures**: Copy Image and Download turn a scoreboard into a picture to share.

## Settings

Both are in the game's own Settings and are kept when you press **Confirm**.

| Where | What |
|---|---|
| Keybindings ▸ **Match History** | The key that opens it, `\` to start with. Click the box and press a key. Backspace there means no key. |
| Misc ▸ More options ▸ **Show match history button** | Shows the round button (on to start with). The key works either way. |

## Fixed in 2.0.9

- **Shell Shockers 1.1:** the Stats Mod records matches again. 1.1 runs matches in a new engine, in a background worker, so the game's code and the match's connection were out of the Stats Mod's reach and nothing was counted. It now reads the player list, your place in it, each kill in the kill feed, the map and the match code from the messages that engine sends the page. It only reads them: nothing is changed or sent. A kill the scoreboard leaves off (a trade) still counts once, and a player who leaves keeps their row. Shell Shockers 1.0 works as before. (Not yet checked in a real 1.1 match.)

## Fixed in 2.0.8

- **Hide Other Players' Names:** added a persisted privacy toggle (shared with Better HUD's `tp-statsHideNames`) to live and saved scoreboards that masks other players as `Player 1`, `Player 2`, ... in scoreboard views, Copy Image, Download, and Copy as Text while keeping your own row recognizable and saved history untouched.
- **Accessible Match History rows & modal hotkey guard:** replaced nested interactive controls in Match History rows with sibling Open / Rename / Delete buttons for proper keyboard Tab order and screen-reader semantics, and prevented the Match History hotkey from toggling the panel behind an open confirm/prompt dialog.
- **Compact v2 history & crash-recovery folding:** writes Match History in Better HUD's compact v2 column format (while keeping JSON/CSV exports plain) and folds any un-flushed `tp-statsSession` snapshot into Match History on startup after a crash or reload.
- **Scoped home-screen button observer:** replaced `document.body` subtree observation with a targeted observer on `.play-panel-btn-group` and its immediate container.

## Fixed in 2.0.7

- Sounds come back after the browser pauses the game's audio, and a sound that was held up no longer plays late.
- The stats window and its dialogs follow your theme's colours (Better HUD's theme colours, or the Mod Menu themes); with no theme they look exactly as before.
- The Mod Menu card says how many matches are kept: 40 by default, up to unlimited with the shared history limit.

## Fixed in 2.0.5

- Player names like `__proto__`, `constructor`, or `toString` no longer collide with `Object.prototype` in match tracking.
- Periodic Match History writes wait while you are aiming (pointer-locked) and flush when you pause, leave, or close the tab, preventing mid-match save hitches.
- Scoreboard picture font embedding now loads only the Latin subset and verifies HTTP status before encoding.
- Added all 77 official Shell Shockers mirror domains to `@match`.

## New in 2.0.4

- An anonymous install count, so the installs badge above can show how many browsers run the Stats Mod. See [Privacy](#privacy). Nothing else changed.

## Fixed in 2.0.3

- Trade kills count. When two players kill each other at the same moment, or a grenade lands after its thrower died, the kill shows in the kill feed but the game leaves it off its own scoreboard. The Stats Mod now counts every kill in the kill feed.
- Kills and deaths in the last second are no longer lost when a player leaves, when you leave a match or close the tab, or when you press Reset Live Stats.
- A player who leaves during your first minute in a match keeps their row if they got a kill or died while you were there.

## Fixed in 2.0.2

- The Show match history button checkbox makes the same sound as the game's other checkboxes.

## Fixed in 2.0.1

- A match is saved even if nothing changed after its first 20 seconds.
- Leaving a match ends it at once: the key opens Match History again, and the match keeps its real length.
- Esc closes Match History when you opened it during a match.

## New in 2.0

- Rebuilt from Better HUD's Match History: the same window, the round button, filters, exports and pictures.
- The key is set in the game's Settings and is `\` to start with. The old `/` and Tab keys are gone, so they no longer get in the way of the game.
- The pop-up after each match and the pinned card are gone. Open Match History when you want it.
- Your saved matches carry over.

## Good to know

- **Better HUD** has Match History built in, so the Stats Mod stays off while Better HUD runs. Both use the same saved history.
- If you use the Mod Menu, it lists the Stats Mod with an on/off switch.
- Matches are saved in your browser only.

## Privacy

- **Install count:** the first time it runs, one anonymous hit goes to a public counter ([Abacus](https://abacus.jasoncameron.dev)) so the installs badge above stays current. No settings, matches, names or IDs. It's sent once per browser; the `ssStatsMod-install-counted` key in site storage remembers it.
- **Pictures:** your userscript manager downloads the html-to-image library from cdnjs when it installs or updates the script. Your matches stay in your browser.

## Credits

- Made by Virojet.
- Pictures are drawn with [html-to-image](https://github.com/bubkoo/html-to-image) (MIT).

## License

[MIT](LICENSE)
