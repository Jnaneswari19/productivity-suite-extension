document.addEventListener("DOMContentLoaded", function () {

  // Load Notes
  chrome.storage.local.get(["notes"], function(data){

    const notes = data.notes || "No notes saved";

    document.getElementById("notesWidget").textContent = notes;

  });


  // Load Sessions
  chrome.storage.local.get(["sessions"], function(data){

    const sessions = data.sessions || {};

    const container = document.getElementById("sessionsWidget");

    if(Object.keys(sessions).length === 0){

      container.textContent = "No sessions saved";

      return;

    }

    for(let name in sessions){

      const div = document.createElement("div");

      div.textContent = name;

      container.appendChild(div);

    }

  });

});