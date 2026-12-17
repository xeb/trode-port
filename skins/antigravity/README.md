# Trode Port — Antigravity / Jetski Plugin

Copy this folder into your global Antigravity plugins directory so `plugin.json` lives at:

```text
~/.gemini/config/plugins/trode-port/plugin.json
```

```sh
mkdir -p ~/.gemini/config/plugins/trode-port
cp -a skins/antigravity/. ~/.gemini/config/plugins/trode-port/
```

Then in the Antigravity desktop app or `agy --hub`, select **Trode Port** under **Settings > Appearance > Preset** (or from the **Trode Port** plugin page under **Plugins / Customizations**).

In the `agy` CLI TUI (1.5.32), `/theme` only lists built-in schemes; load the Trode Port palette into your terminal (see `skins/terminals/`) and run `/theme terminal`.
