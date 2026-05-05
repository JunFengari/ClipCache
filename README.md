# 🌌 VoidClip

A fast, keyboard-driven snippet launcher that lets you summon your most-used commands and snippets from the void.
It's a lightweight desktop app for storing, searching, and instantly copying your most-used snippets, anything you don’t want to keep retyping. It appears as fast as it disappears, so you can keep coding.

Video introduction:

---

### Usage

- summon the app with global shortcut: CTRL + SHIFT + SPACE
- type in your search word
- navigate snippets with ARROW UP and ARROW DOWN
- clear search bar with ESC
- send the app back to the void with ESC ESC

---

### Tech Stack

Electron / JavaScript / HTML/CSS / Node.js

---

### Installing from Releases

Under construction...

### Installing locally

Under construction...

### Adding snippets

Snippets are stored and added locally in `/data/snippets.json`

Example format:

```
[
  {
    "title": "start dev server",
    "content": "npm run dev"
  },
  {
    "title": "git force",
    "content": "git push --force-with-lease"
  }
]

```

Just add your snippets to the json file, and VoidClip will update them automatically to your running exe.
Future versions of the app will be adding an "Add" feature directly in the app. The Add button exists in the app as a placeholder as of version 1.1.0.

---

### Authors

Made by Jun Fengari, using base Electron template from https://github.com/nasha-wanich/electron-app-template .
Nasha Wanichwecharungruang's template provides excellent and easy instructions for starting your own Electron projects!

GitHub: https://github.com/JunFengari

Portfolio:
