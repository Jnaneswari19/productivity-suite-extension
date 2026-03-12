// Runs when the extension is installed
chrome.runtime.onInstalled.addListener(() => {

  // Create a right-click context menu item
  chrome.contextMenus.create({
    id: "add-to-notes",
    title: "Add page to notes",
    contexts: ["page"]
  });

});


// Handle context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {

  if (info.menuItemId === "add-to-notes") {

    chrome.storage.local.get("notes", (data) => {

      const existingNotes = data.notes || "";

      const newNote = existingNotes + "\n" + tab.title + " - " + tab.url;

      chrome.storage.local.set({
        notes: newNote
      });

    });

  }

});


// Keyboard shortcut to save current tab session
chrome.commands.onCommand.addListener((command) => {

  if (command === "save-session") {

    chrome.tabs.query({ currentWindow: true }, (tabs) => {

      const urls = tabs.map(tab => tab.url);

      chrome.storage.local.set({
        quickSession: urls
      });

    });

  }

});


// Website blocking logic
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {

  if (changeInfo.status === "loading" && tab.url) {

    chrome.storage.sync.get("blockedSites", (data) => {

      const sites = data.blockedSites || [];

      const isBlocked = sites.some(site => tab.url.includes(site));

      if (isBlocked) {

        chrome.tabs.update(tabId, {
          url: chrome.runtime.getURL("blocked.html")
        });

      }

    });

  }

});