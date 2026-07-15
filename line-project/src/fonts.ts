import maliraUrl from "./assets/fonts/Malira.otf";

const style = document.createElement("style");
style.setAttribute("data-font", "malira");
style.textContent = `
@font-face {
  font-family: "Malira";
  src: url("${maliraUrl}") format("opentype");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
`;
document.head.appendChild(style);

export { maliraUrl };
