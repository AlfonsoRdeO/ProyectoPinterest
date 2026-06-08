import "./Header.css";

export class Header {
  constructor(onLogoClick) {
    this.onLogoClick = onLogoClick;
  }

  render() {
    const header = document.createElement("header");
    header.className = "header";

    const container = document.createElement("div");
    container.className = "header__container";

    const logo = document.createElement("button");
    logo.className = "header__logo";
    logo.textContent = "📌 Pinterest";
    logo.type = "button";
    logo.addEventListener("click", this.onLogoClick);

    container.appendChild(logo);
    header.appendChild(container);

    return header;
  }
}
