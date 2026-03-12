const saveSessionBtn = document.querySelector('[data-testid="save-session-btn"]');
const sessionsList = document.querySelector('[data-testid="sessions-list"]');

const notesTextarea = document.querySelector('[data-testid="notes-textarea"]');
const saveNotesBtn = document.querySelector('[data-testid="save-notes-btn"]');
const optionsBtn = document.querySelector('[data-testid="open-options-btn"]');

loadSessions();
loadNotes();

saveSessionBtn.onclick = () => {

    const sessionName = prompt("Enter session name");

    chrome.tabs.query({ currentWindow: true }, tabs => {

        const urls = tabs.map(tab => tab.url);

        chrome.storage.local.get("sessions", data => {

            const sessions = data.sessions || {};
            sessions[sessionName] = urls;

            chrome.storage.local.set({ sessions }, loadSessions);

        });

    });

};

function loadSessions() {

    chrome.storage.local.get("sessions", data => {

        const sessions = data.sessions || {};

        sessionsList.innerHTML = "";

        Object.keys(sessions).forEach(name => {

            const btn = document.createElement("button");

            btn.innerText = "Restore " + name;

            btn.setAttribute("data-testid", `restore-session-${name}`);

            btn.onclick = () => {

                chrome.windows.create({
                    url: sessions[name]
                });

            };

            sessionsList.appendChild(btn);

        });

    });

}

saveNotesBtn.onclick = () => {

    chrome.storage.local.set({
        notes: notesTextarea.value
    });

};

function loadNotes() {

    chrome.storage.local.get("notes", data => {

        notesTextarea.value = data.notes || "";

    });

}

optionsBtn.onclick = () => {

    chrome.runtime.openOptionsPage();

};