# <h1> <img src="images/voidclip-logo.png" width="40" style="vertical-align: middle;" /> VoidClip </h1>

A fast, keyboard-driven snippet launcher that lets you summon your most-used commands and snippets from the void.
It's a lightweight desktop app for storing, searching, and instantly copying your most-used snippets, anything you don’t want to keep retyping. It appears as fast as it disappears, so you can keep coding.

Video introduction: coming soon...

---

## Usage

- summon the app with global shortcut: `CTRL + SHIFT + SPACE`
- type in your search word
- navigate snippets with `ARROW UP` and `ARROW DOWN`
- press `ENTER` to automatically copy your snippet
- clear search bar with `ESC`
- send the app back to the void with `ESC ESC`

---

### Tech Stack

Electron / JavaScript / HTML / CSS / Node.js

---

### Platform Support

VoidClip is currently developed and tested on Windows 11.
MacOS and Linux are not officially supported yet, and the app may not function properly.

---

### Installing from Releases

... under construction ...

<!-- This version does not support snippet addition.
Download the latest release:
Go to the [Releases page](https://github.com/JunFengari/voidclip/releases)
Download the `.exe` file and run it.
-->

---

## Installing locally

- Clone the repository: `git clone https://github.com/JunFengari/voidclip.git`
- Move to the folder: `cd voidclip`
- Install dependencies with `npm install`
- Run in hot-reload electronmon development mode with `npm run dev` (or less recommended, no reload with `npm start`)
- In development, the app is conjured with the same command as in use, please be sure the real exe is not running in the background during development, cancel any VoidClip processes in the Task Manager before development.
- Build the desktop app with `npm run dist`. You'll find the exe in the new /dist folder.
- Add snippets with the instructions below.
- Make sure to add your app shortcut to your startup applications, so the app is running for when you need it.

---

## Adding snippets

Snippets are stored and added locally in `/data/snippets.json`
You'll need to create a folder in the main directory called 'data', under which you create the snippets.json file.

Example format of snippets.json:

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

Just add your snippets to the json file. 
For security reasons, do not add your passwords to this application, it is not built for that purpose.
--- Automatic snippet updating is not working, this is under construction ---

Future versions of the app will be implimenting an "Add" feature directly in the app. The Add button exists in the app as a placeholder as of version 1.1.0.

---

---

### Authors

Made by Jun Fengari, using base Electron template from https://github.com/nasha-wanich/electron-app-template .
Nasha Wanichwecharungruang's template provides excellent and easy instructions for starting your own Electron projects!

GitHub: https://github.com/JunFengari

Portfolio: link incoming
