const noteInput = document.getElementById('noteInput');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');

window.addEventListener('DOMContentLoaded', loadNotes);

addNoteBtn.addEventListener("click", () => {
    const noteText = noteInput.value.trim();
    if (noteText === "") return;
    createNote(noteText); 
    saveNotes(); 
    noteInput.value = '';
});

function createNote(noteText) {
    const noteDiv = document.createElement("div");
    noteDiv.classList.add("bg-yellow-100", "p-4", "rounded-lg", "shadow", "relative");

    noteDiv.innerHTML = `
        <p class="text-gray-700">${noteText}</p>
        <div class="absolute top-2 right-2 flex gap-2">
            <button class="edit-btn text-blue-500 hover:text-blue-700">Edit</button>
            <button class="delete-btn text-red-500 hover:text-red-700">Delete</button>
        </div>
    `;

    notesContainer.appendChild(noteDiv);

    const noteParagraph = noteDiv.querySelector("p");

    // Edit
    noteDiv.querySelector(".edit-btn").addEventListener("click", () => {
        const textPrompt = prompt("Edit your note:", noteParagraph.textContent);
        if (textPrompt !== null && textPrompt.trim() !== "") {
            noteParagraph.textContent = textPrompt.trim();
            saveNotes();
        }
    });

    // Delete
    noteDiv.querySelector(".delete-btn").addEventListener("click", () => {
        noteDiv.remove();
        saveNotes();
    });
}
function saveNotes() {
    const notesArray = [];
    notesContainer.querySelectorAll('p').forEach(note => {
        notesArray.push(note.textContent);
    });
    localStorage.setItem('notes', JSON.stringify(notesArray));
}

function loadNotes() {
    const storedNotes = JSON.parse(localStorage.getItem('notes'));
    if(storedNotes && storedNotes.length > 0) {
        storedNotes.forEach(noteText => {
            createNote(noteText);
        });
    }
}

