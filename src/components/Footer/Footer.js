import "./Footer.css";

export class Footer {
  render() {
    const footer = document.createElement("footer");
    footer.className = "footer";

    const container = document.createElement("div");
    container.className = "footer__container";

    const text = document.createElement("p");
    text.className = "footer__text";
    text.textContent = "Imágenes proporcionadas por ";

    const link = document.createElement("a");
    link.className = "footer__link";
    link.href = "https://unsplash.com";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Unsplash";

    text.appendChild(link);
    container.appendChild(text);
    footer.appendChild(container);

    return footer;
  }
}
