// logic.test.js
const test = require('node:test');
const assert = require('node:assert');
const { validateNoteLength } = require('./logic.js');

test('Основной случай: текст меньше 500 символов', () => {
    assert.strictEqual(validateNoteLength('Привет'), true);
});

test('Граничный случай: текст ровно 500 символов', () => {
    const text = 'a'.repeat(500);
    assert.strictEqual(validateNoteLength(text), true);
});

test('Ошибочный случай: текст больше 500 символов', () => {
    const text = 'a'.repeat(501);
    assert.strictEqual(validateNoteLength(text), false);
});

test('Дефект: текст с пробелами по краям длиннее 500 символов', () => {
    const text = ' ' + 'a'.repeat(501) + ' ';
    assert.strictEqual(validateNoteLength(text), false); 
});