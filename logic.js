// logic.js
function validateNoteLength(text) {
    if (text.trim().length > 500) {
        return false;
    }
    return true;
}

module.exports = { validateNoteLength };
// Учебный комментарий для revert