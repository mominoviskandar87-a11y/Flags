import {countries } from "./data.js";

const themeButton = document.querySelector(".btn");

themeButton.addEventListener("click", () => {
	const isDarkMode = document.body.classList.toggle("dark-mode");
	themeButton.setAttribute("aria-pressed", isDarkMode);
});
