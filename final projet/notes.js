// Navbar Responsive Toggle
const toggleButton = document.querySelector('.toggle-button');
const navbar = document.querySelector('.navbar');

toggleButton.addEventListener('click', (e) => {
    e.preventDefault(); 
    navbar.classList.toggle('active');
});
     
const saveBtn = document.getElementById('save-btn');
const statusText = document.getElementById('status');
const noteTitleInput = document.getElementById('note-title');
const notesListContainer = document.getElementById('notes-list');
const grammarResults = document.getElementById('grammar-results');  

let currentNoteId = null;

const quill = new Quill('#editor-container', {
    theme: 'snow',
    placeholder: 'Write your notes here...',
    modules: {
        toolbar: {
            container: [
                ['bold', 'italic', 'underline'],
                [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                ['grammar'] 
            ],
            handlers: {
                'grammar': function() {
                    checkGrammar(); 
                }
            }
        }
    } 
});

const grammarButtonInToolbar = document.querySelector('.ql-grammar');
if (grammarButtonInToolbar) {
    grammarButtonInToolbar.innerHTML = 'Check Grammar';
}

function getNotes() {
    const notes = localStorage.getItem('wstudy_notes');
    return notes ? JSON.parse(notes) : [];
}

function displayNotes() {
    const notes = getNotes();
    notesListContainer.innerHTML = '';
    if(notes.length === 0) {
        notesListContainer.innerHTML = '<p style="color: #8fa7dc; font-size: 14px;">There is no saved Notes.</p>';
        return;
    }

    notes.forEach(note => {
        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';
        noteCard.setAttribute('onclick', `loadNote('${note.id}')`);
        noteCard.innerHTML = `
            <div class="note-card-title">${note.title}</div>
            <button class="btn-delete" onclick="deleteNote(event, '${note.id}')">Delete</button>
        `;
        notesListContainer.appendChild(noteCard);
    });
}

function saveNote() {
    const title = noteTitleInput.value.trim() || "Untitled";
    const htmlContent = quill.root.innerHTML;
    const textContent = quill.getText().trim();

    if (textContent.length === 0) {
        updateStatus("The note is empty", "error");
        return;
    }

    let notes = getNotes();

    if (currentNoteId) {
        notes = notes.map(note => note.id === currentNoteId ? { ...note, title, content: htmlContent } : note);
        updateStatus("Updated successfully", "success");
    } else {
        const newNote = {
            id: Date.now().toString(),
            title: title,
            content: htmlContent
        };
        notes.push(newNote);
        updateStatus("Saved successfully", "success");
    }

    localStorage.setItem('wstudy_notes', JSON.stringify(notes));
    resetEditor();
    displayNotes();
}

window.loadNote = function(id) {
    const notes = getNotes();
    const selectedNote = notes.find(note => note.id === id);
    if (selectedNote) {
        currentNoteId = selectedNote.id;
        noteTitleInput.value = selectedNote.title;
        quill.root.innerHTML = selectedNote.content;
        saveBtn.textContent = "Update"; 
    }
}

window.deleteNote = function(event, id) {
    event.stopPropagation(); 
    let notes = getNotes();
    notes = notes.filter(note => note.id !== id);
    localStorage.setItem('wstudy_notes', JSON.stringify(notes));
            
    if (currentNoteId === id) {
        resetEditor();
    }     
    displayNotes();
    updateStatus("The Note is Deleted", "success");
}

function resetEditor() {
    currentNoteId = null;
    noteTitleInput.value = '';
    quill.setContents([]);
    saveBtn.textContent = "Save";
    grammarResults.innerHTML = '';
}

function updateStatus(msg, type) {
    statusText.textContent = msg;
    statusText.className = "status-msg " + (type === "success" ? "status-success" : "status-error");
    setTimeout(() => statusText.textContent = "", 3000);
}

saveBtn.addEventListener('click', saveNote);
displayNotes();

// LanguageTool API Integration
async function checkGrammar() {
    const text = quill.getText().trim();

    if (!text) {
        updateStatus('Write something first', 'error');
        return;
    }

    grammarResults.innerHTML = '<p style="color:#3b5ca9; font-weight:bold;">Checking grammar...</p>';

    try {
        const response = await fetch('https://api.languagetool.org/v2/check', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                text: text,
                language: 'en-US'
            })
        });

        if (!response.ok) {
            throw new Error('Failed to connect to LanguageTool API');
        }

        const data = await response.json();

        if (data.matches.length === 0) {
            grammarResults.innerHTML = `
                <div class="grammar-success">
                    No grammar mistakes found! Your text is good.
                </div>
            `;
            return;
        }

        let html = `
            <div class="grammar-errors">
                <h4 style="color:#3b5ca9; margin-bottom:10px;">Grammar Suggestions</h4>
        `;

        data.matches.forEach(match => {
            const wrongWord = text.substring(match.offset, match.offset + match.length);
            const suggestion = match.replacements[0]?.value || 'No suggestion';

            html += `
                <div class="grammar-item">
                    <span style="color:#ff4757; font-weight:bold;">${wrongWord}</span> 
                    → 
                    <span style="color:#2ed573; font-weight:bold;">${suggestion}</span>
                    <p style="font-size:13px; color:#555; margin-top:3px;">${match.message}</p>
                </div>
            `;
        });

        html += '</div>';
        grammarResults.innerHTML = html;

    } catch (error) {
        console.error(error);
        grammarResults.innerHTML = `
            <div class="grammar-error">
                Failed to check grammar. Please try again.
            </div>
        `;
        updateStatus('Grammar check failed', 'error');
    }
}