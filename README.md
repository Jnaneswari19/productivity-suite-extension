# Productivity Suite Chrome Extension

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

A **multi-feature productivity Chrome extension** built using **Manifest V3** that helps users stay focused and organized.

The extension includes:

* Tab Session Manager
* Persistent Notes
* Website Blocker
* Custom New Tab Dashboard
* Context Menu Integration
* Keyboard Shortcuts
* Data Export

---

# Features

## Tab Session Manager

Save and restore groups of browser tabs.

**Capabilities**

* Save all open tabs into a session
* View saved sessions in popup
* Restore sessions instantly

---

## Persistent Notes

Quick notes system inside the extension.

**Capabilities**

* Write notes inside popup
* Automatically saved
* Displayed in dashboard

---

## Website Blocker

Block distracting websites to improve productivity.

**Capabilities**

* Add hostnames to blocklist
* Automatically redirect blocked websites
* Custom blocked message page

Example blocked domains:

```text
facebook.com
twitter.com
instagram.com
```

---

## Custom New Tab Dashboard

Overrides Chrome’s default new tab page with a **Productivity Dashboard**.

Displays:

* Saved Notes
* Saved Sessions

---

## Keyboard Shortcuts

| Shortcut         | Action                   |
| ---------------- | ------------------------ |
| Ctrl + Shift + S | Save current tab session |
| Ctrl + Shift + P | Open extension popup     |

---

## Context Menu Integration

Right-click any webpage to add the page to your notes.

Example option:

```text
Add Page to Notes
```

---

## Data Export

Users can export their data as a JSON file.

Exported data includes:

* Notes
* Saved Sessions
* Blocked Websites

---

# Technologies Used

* JavaScript
* HTML
* CSS
* Chrome Extension APIs
* Manifest V3
* Webpack

---

# Chrome APIs Used

This project uses several Chrome APIs:

* chrome.tabs
* chrome.storage.local
* chrome.storage.sync
* chrome.contextMenus
* chrome.commands
* chrome.runtime

---

# Project Structure

```
productivity-suite-extension
│
├ manifest.json
├ popup.html
├ popup.js
├ options.html
├ options.js
├ background.js
├ blocked.html
├ newtab.html
├ newtab.js
│
├ package.json
├ webpack.config.js
└ README.md
```

---

# Installation

### 1 Clone or Download Repository

```
git clone https://github.com/your-username/productivity-suite-extension.git
```

---

### 2 Open Chrome Extensions

Navigate to:

```
chrome://extensions
```

---

### 3 Enable Developer Mode

Toggle **Developer Mode** in the top-right corner.

---

### 4 Load Extension

Click **Load Unpacked** and select the project folder.

The extension will now appear in your Chrome toolbar.

---

# Usage

### Save Session

Open multiple tabs → Click extension popup → **Save Session**

### Write Notes

Open popup → Write notes → Click **Save Notes**

### Block Website

Open **Options Page** → Add hostname → Website will be blocked

### Open Dashboard

Open a new tab → Productivity dashboard appears

---

# Example Use Cases

* Save research sessions
* Block distracting websites during work
* Quickly store browsing notes
* Organize tab workflows

---

# Learning Outcomes

This project demonstrates knowledge of:

* Chrome Extension Development
* Manifest V3 architecture
* Chrome Storage APIs
* Service Workers
* Event-driven programming
* Browser UI interaction

---


# Author

Jnaneswari

Developed as a productivity-focused Chrome extension project demonstrating modern Chrome Extension (Manifest V3) development, including session management, website blocking, notes persistence, and a custom productivity dashboard.

---

