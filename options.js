const input = document.querySelector('[data-testid="block-hostname-input"]');
const addBtn = document.querySelector('[data-testid="add-block-btn"]');
const list = document.querySelector('[data-testid="blocked-sites-list"]');
const exportBtn = document.querySelector('[data-testid="export-data-btn"]');

loadBlockedSites();

addBtn.onclick = () => {

    const hostname = input.value;

    chrome.storage.sync.get("blockedSites", data => {

        const sites = data.blockedSites || [];

        sites.push(hostname);

        chrome.storage.sync.set({ blockedSites: sites }, loadBlockedSites);

    });

};

function loadBlockedSites() {

    chrome.storage.sync.get("blockedSites", data => {

        const sites = data.blockedSites || [];

        list.innerHTML = "";

        sites.forEach(site => {

            const li = document.createElement("li");
            li.innerText = site;

            list.appendChild(li);

        });

    });

}