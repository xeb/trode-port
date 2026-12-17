# Fonts

All bundled fonts are licensed under the **SIL Open Font License 1.1** (see `OFL.txt`).

| Role | Family | Files | License / Copyright |
|---|---|---|---|
| Display / Headers | **Michroma** | `ttf/Michroma-Regular.ttf`, `woff2/michroma-400.woff2` | SIL OFL 1.1 — Copyright 2011 The Michroma Project Authors |
| UI / Menus / Titlebars | **Chakra Petch** | `ttf/ChakraPetch-{Regular,Medium,SemiBold}.ttf`, `woff2/chakra-petch-{400,500,600,700}.woff2` | SIL OFL 1.1 — Copyright 2018 The Chakra Petch Project Authors |
| Prose | **Inter** | `woff2/inter-variable.woff2` | SIL OFL 1.1 — Copyright 2020 The Inter Project Authors |
| Monospace (web) | **IBM Plex Mono** | `woff2/ibm-plex-mono-{400,500,600}.woff2` | SIL OFL 1.1 — Copyright 2017 IBM Corp. |

## Linux terminal font

For Waybar, Fuzzel, tmux, and terminal glyphs, install **JetBrainsMono Nerd Font** via your package manager (for example, `pacman -S ttf-jetbrains-mono-nerd` on Arch Linux).

## Install desktop `.ttf` files on Linux

```sh
sudo mkdir -p /usr/local/share/fonts/trode-port
sudo cp fonts/ttf/*.ttf /usr/local/share/fonts/trode-port/
sudo chmod 644 /usr/local/share/fonts/trode-port/*.ttf
sudo fc-cache -fv
```

*(Installing under `/usr/local/share/fonts/` ensures display-manager users such as `greeter` can also load Michroma and Chakra Petch.)*
