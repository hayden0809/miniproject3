import validateForm from './frontendValidation.js';

const form = document.querySelector("#form");
form.addEventListener('submit', validateForm);