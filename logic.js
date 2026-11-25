// logic.js
function validateNoteLength(text) {
    if (text.length > 500) {
        return false;
    }
    return true;
}

module.exports = { validateNoteLength };