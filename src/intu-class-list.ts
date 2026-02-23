// ==UserScript==
// @name         Intu class list
// @namespace    http://tampermonkey.net/
// @version      2026-02-22
// @description  try to take over the world!
// @author       You
// @match        https://www.icesi.edu.co/moodle/mod/data/edit.php*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=edu.co
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const codesTextArea = document.createElement('textarea');

  codesTextArea.style =
    'height: 250px; overflow-y: auto; width: 200px; background-color: #fff; border: 1px solid black; position: fixed; bottom: 2px; right: 2px;';

  const body = document.querySelector('body');

  if (!body) return;

  body.appendChild(codesTextArea);

  const codeInput = document.getElementById(
    'codigo_estudiante',
  ) as HTMLInputElement | null;

  if (!codeInput) return;

  const setCodesButton = document.createElement('button');

  setCodesButton.style = 'position: fixed; bottom: 270px; right: 2px';
  setCodesButton.innerText = 'Register codes';

  body.appendChild(setCodesButton);

  const searchStudentButton = document.getElementById(
    'button_codigo',
  ) as HTMLButtonElement | null;

  if (!searchStudentButton) return;

  let course = '';
  let monitor = '';
  let activity = '';
  let mod = '';

  const courseSelector = document.getElementById(
    'field_357',
  ) as HTMLSelectElement | null;
  const monitorSelector = document.getElementById(
    'field_367',
  ) as HTMLSelectElement | null;
  const activitySelector = document.getElementById(
    'field_365',
  ) as HTMLSelectElement | null;
  const modSelector = document.getElementById(
    'field_3978',
  ) as HTMLSelectElement | null;

  const form = document.querySelector('form');

  if (
    !courseSelector ||
    !monitorSelector ||
    !activitySelector ||
    !modSelector ||
    !form
  )
    return;

  let codes: string[] = [];
  let currentCode = 0;

  const searchStudent = async (code: string) => {
    codeInput.value = code;
    searchStudentButton.click();
  };

  const originalFetch = window.fetch;

  const handleStudentFound = async () => {
    courseSelector.value = course;
    courseSelector.dispatchEvent(new Event('change', { bubbles: true }));
    monitorSelector.value = monitor;
    activitySelector.value = activity;
    modSelector.value = mod;

    console.log(codes[currentCode]);

    currentCode++;

    if (currentCode < codes.length) {
      await searchStudent(codes[currentCode]);
    } else {
      window.fetch = originalFetch;
      console.log('Finished processing all students');
    }
  };

  setCodesButton.addEventListener('click', async () => {
    currentCode = 0;
    course = courseSelector.value;
    monitor = monitorSelector.value;
    activity = activitySelector.value;
    mod = modSelector.value;

    if (course === '' || monitor === '' || activity === '' || mod === '')
      return;

    window.fetch = async (...args) => {
      const response = await originalFetch(...args);

      if (typeof args[0] === 'string' && args[0].includes('dito/search.php')) {
        setTimeout(() => {
          handleStudentFound();
        }, 0);
      }

      return response;
    };

    codes = codesTextArea.value.split(',');
    await searchStudent(codes[currentCode]);
  });
})();
