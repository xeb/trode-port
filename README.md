![Trode Port](screenshots/hero.png)

# Trode Port

Cold desaturated hospital slate-sage surfaces (`#111614` / `#161D1A`) over worn black leather (`#0B0E0D`), spiked with arterial crimson (`#FF241A`) and crisp surgical chalk copy (`#DDE4E0`).

Born as a dark theme for a web/mobile workspace and an Arch Linux Wayland laptop (`vade`), **Trode Port** aims for the cassette-futurism restraint of the Apple TV+ *Neuromancer* key-art aesthetic while staying legible and low-fatigue across eight-hour days.

> **Design note:** Trode Port is an original fan-inspired palette and skin kit, not affiliated with Apple TV+ or the William Gibson estate.

---

## Visual Principles

- **Cold slate-sage, not harsh `#000000`:** Every surface steps gently from `#0B0E0D` (base) → `#0D1210` (recessed well) → `#111614` (rail/bar) → `#161D1A` (raised plate) → `#1C2420` (hover), separated by oxidized-steel hairlines (`#293530` / `#465951`).
- **Disciplined crimson:** Arterial crimson (`#FF241A`) is reserved for focus borders, active indicators, primary CTAs, cursors, display titles, and the cranial-jack contact LED. Never flood large containers with red.
- **No scanlines, no CRT blur:** Crisp `2–4 px` hardware corners, `2 px` active window borders, subtle optical glow on display titles, and quiet industrial corner registration brackets.
- **Accessible by default:** Body text (`#DDE4E0` on `#0B0E0D` = **15.0:1**; on `#111614` = **14.1:1**), primary buttons (`#0A0606` on `#FF241A` = **5.3:1**), links (`#FF5B52` = **6.0:1**), and semantic status tones all meet WCAG AA (`>= 4.5:1`). Code comments use `#677A71` (**4.0:1** on `#111614`).

---

## Gallery

### Web & Mobile

![Web live pane and theme menu](screenshots/web-desk.png)

| Standby Desk | Trace / Prose |
|---|---|
| ![Web standby desk](screenshots/web-standby.png) | ![Web prose trace](screenshots/web-trace.png) |

![Mobile showcase](screenshots/mobile-showcase.png)

### Wayland Desktop (`vade`)

![Wayland desktop with Waybar, Labwc, Kitty, tmux, Fuzzel, and Mako](screenshots/vade-desktop.png)

| ReGreet Login | Swaylock |
|---|---|
| ![ReGreet login screen](screenshots/vade-login.png) | ![Swaylock screen](screenshots/vade-lock.png) |

*(All screenshots use synthetic placeholder copy.)*

---

## Color Palette

Machine-readable tokens live in [`tokens/palette.json`](tokens/palette.json), [`tokens/trode-port.css`](tokens/trode-port.css), and [`tokens/tailwind.theme.css`](tokens/tailwind.theme.css).

### Surfaces, Borders & Inks

| Role | Token | Hex | Usage |
|---|---|---|---|
| Leather / Base | `bg` | `#0B0E0D` | Root canvas, terminal background, input wells |
| Recessed Well | `bg_well` | `#0D1210` | Code blocks, recessed viewports |
| Rail / Bar | `bg_rail` | `#111614` | Sidebars, Waybar, Fuzzel, modal/login cards |
| Raised / Plate | `bg_raised` | `#161D1A` | Active tabs, tmux status bar, Mako, secondary buttons |
| Hover / Card | `bg_hover` | `#1C2420` | Selected launcher row, hover states |
| Hairline | `border` | `#293530` | Inactive borders, dividers |
| Steel | `border_strong` | `#465951` | Button outlines, strong borders, corner marks |
| Chalk | `ink` | `#DDE4E0` | Primary prose & terminal foreground |
| UI Chalk | `ink_ui` | `#CDD6D1` | Secondary buttons & menu labels |
| Sage Grey | `ink_soft` | `#8C9E95` | Secondary copy, unfocused metadata |
| Comment | `ink_comment` | `#677A71` | Syntax comments (`4.0:1` on `bg_rail`) |
| Stencil | `ink_faint` | `#596961` | Micro-stencils, inactive workspaces, hints |

### Accent & Semantic Status

| Role | Token | Hex | Usage |
|---|---|---|---|
| Arterial Crimson | `accent` | `#FF241A` | Focused borders, active indicators, primary CTA, cursor |
| Crimson Hover | `accent_strong` | `#FF473E` | Primary button hover |
| Crimson Title | `title` | `#FF3A30` | Display titles, active workspace/tab, launcher matches |
| Accent Ink | `accent_ink` | `#0A0606` | Text & icons on solid `#FF241A` fills |
| Accent Tint | `accent_tint` | `#2B1312` | Subtle crimson tint (`rgba(255, 36, 26, 0.14)`), selections |
| Link | `link` | `#FF5B52` | Hyperlinks, bright crimson highlights |
| Link Hover | `link_strong` | `#FF8680` | Hovered links, function accents |
| Sage Live | `ok` | `#6EA88B` | Success, charging, diff additions (`ok_bg`: `#16261F`) |
| Amber Wait | `warn` | `#DB9A44` | Warnings, waiting states, caps-lock (`warn_bg`: `#2A2013`) |
| Danger | `danger` | `#FF382E` | Errors, failed auth, diff deletions (`danger_bg`: `#2E1413`) |
| Teal | `teal` | `#7CB5A8` | Paths, inline code, secondary highlights |

### Terminal ANSI 16

| Index | Name | Normal | Bright |
|---|---|---|---|
| 0 / 8 | Black | `#121815` | `#596961` |
| 1 / 9 | Red | `#FF382E` | `#FF5C54` |
| 2 / 10 | Green | `#6EA88B` | `#8CC4A8` |
| 3 / 11 | Yellow | `#DB9A44` | `#EBB266` |
| 4 / 12 | Blue | `#7FA89A` | `#9CC2B5` |
| 5 / 13 | Magenta | `#B58D7E` | `#CCA698` |
| 6 / 14 | Cyan | `#7CB5A8` | `#9ACEC2` |
| 7 / 15 | White | `#CDD6D1` | `#ECF2EE` |

---

## Typography

All bundled fonts are under [`fonts/`](fonts/) and licensed under **SIL OFL 1.1** (see [`fonts/OFL.txt`](fonts/OFL.txt) and [`fonts/README.md`](fonts/README.md)).

| Role | Family | Weight | Style Notes |
|---|---|---|---|
| **Display / Headers** | `Michroma` | 400 | Uppercase, wide tracking (`0.09–0.14em`), subtle crimson glow |
| **UI / Menus / Titlebars** | `Chakra Petch` | 400–700 | Sharp geometric labels, buttons, window titles |
| **Prose** | `Inter` | 400–700 (variable) | Long-form reading & conversation bodies |
| **Monospace (Web)** | `IBM Plex Mono` | 400–600 | Code blocks, badges, timestamps |
| **Monospace (Terminal)** | `JetBrainsMono Nerd Font` | 400–800 | Install separately for Nerd Font icons (e.g. `ttf-jetbrains-mono-nerd`) |

---

## Skins & Quick Start

Open [`skins/web/demo.html`](skins/web/demo.html) in any browser for an interactive click-to-copy swatch and component specimen.

### Web & Apps

| Target | Path | Notes |
|---|---|---|
| JSON Tokens | [`tokens/palette.json`](tokens/palette.json) | Surfaces, ANSI 16, syntax 18, fonts, radii, shadows |
| CSS Variables | [`tokens/trode-port.css`](tokens/trode-port.css) | `:root` and `[data-theme="trode-port"]` |
| Tailwind v4 | [`tokens/tailwind.theme.css`](tokens/tailwind.theme.css) | Drop-in `@theme` block |
| Web Primitives & Specimen | [`skins/web/`](skins/web/) | `fonts.css`, `trode-port.css`, interactive `demo.html` |
| React Native / Expo / TS | [`skins/react-native/tokens.ts`](skins/react-native/tokens.ts) | Flat palette, fonts, radii, ANSI object |
| Antigravity / Jetski Plugin | [`skins/antigravity/`](skins/antigravity/) | Copy to `~/.gemini/config/plugins/trode-port/` (includes Home & Chat SVGs) |
| Base16 | [`skins/base16/trode-port.yaml`](skins/base16/trode-port.yaml) | Standard tinted-theming Base16 YAML |

### Terminals & Shell

| Target | Path | Install |
|---|---|---|
| Kitty | [`skins/terminals/kitty.conf`](skins/terminals/kitty.conf) | `include /path/to/skins/terminals/kitty.conf` |
| Foot (`1.28+`) | [`skins/terminals/foot.ini`](skins/terminals/foot.ini) | Copy to `~/.config/foot/foot.ini` |
| Ghostty | [`skins/terminals/ghostty`](skins/terminals/ghostty) | Copy to `~/.config/ghostty/themes/trode-port`, set `theme = trode-port` |
| Alacritty | [`skins/terminals/alacritty.toml`](skins/terminals/alacritty.toml) | Import under `[general]` in `alacritty.toml` |
| Windows Terminal | [`skins/terminals/windows-terminal.json`](skins/terminals/windows-terminal.json) | Add object to `schemes` in `settings.json` |
| tmux | [`skins/terminals/tmux.conf`](skins/terminals/tmux.conf) | Source or paste into `~/.tmux.conf` |
| Bash prompt | [`skins/terminals/bashrc-prompt.sh`](skins/terminals/bashrc-prompt.sh) | Source from `~/.bashrc` |

### Wayland / Linux Desktop

| Target | Path | Install |
|---|---|---|
| Labwc / Openbox | [`skins/wayland/labwc/`](skins/wayland/labwc/) | Copy `TrodePort/` to `~/.local/share/themes/`, merge `rc-theme-snippet.xml` |
| Sway | [`skins/wayland/sway/theme.conf`](skins/wayland/sway/theme.conf) | Include/merge into `~/.config/sway/config` |
| Waybar | [`skins/wayland/waybar/style.css`](skins/wayland/waybar/style.css) | Supports both `sway/workspaces` (`.focused`) and `ext/workspaces` (`.active`) |
| Fuzzel | [`skins/wayland/fuzzel/fuzzel.ini`](skins/wayland/fuzzel/fuzzel.ini) | Copy to `~/.config/fuzzel/fuzzel.ini` |
| Mako | [`skins/wayland/mako/config`](skins/wayland/mako/config) | Copy to `~/.config/mako/config` |
| Swaylock | [`skins/wayland/swaylock/config`](skins/wayland/swaylock/config) | Copy to `~/.config/swaylock/config` (uses `trode-port-lock.png`) |
| ReGreet | [`skins/wayland/regreet/`](skins/wayland/regreet/) | Copy `regreet.css` & `regreet.toml` to `/etc/greetd/` (uses `trode-port-login.png`) |
| GTK 3 / 4 | [`skins/wayland/gtk/settings.ini`](skins/wayland/gtk/settings.ini) | Copy to `~/.config/gtk-{3.0,4.0}/settings.ini` |

---

## Assets & Wallpapers

All vector marks and wallpapers live under [`assets/`](assets/):

- **Marks & emblems:** `mark-trode.svg` (36×36 badge), `logo-128.svg` (128×128 padded icon), `emblem-trode.svg` (180×180 schematic cranial-jack), `wordmark-vade.svg`.
- **Wallpapers** (`assets/wallpapers/`, both scalable `.svg` and rendered `1920×1080` `.png`):
  - `trode-port-desktop` — centered emblem + `TRODE PORT` wordmark + circuit traces
  - `trode-port-minimal` — ambient slate-sage grid, traces, and corner marks (no text)
  - `trode-port-login` — top-shifted layout for ReGreet / display manager cards
  - `trode-port-lock` — top-shifted layout with radial ticks around the center `swaylock` ring (`r = 88 px`)
  - `trode-port-home.svg` / `trode-port-chat.svg` — lightweight SVGs (subtle motion respecting `prefers-reduced-motion: reduce`) for the Antigravity UI plugin

---

## License

- **Theme tokens, skins, documentation, and SVG/PNG artwork:** [MIT License](LICENSE).
- **Bundled fonts (`fonts/`):** [SIL Open Font License 1.1](fonts/OFL.txt) — copyright remains with their respective authors.
