import "./Gallery.css";
import { PhotoCard } from "../PhotoCard/PhotoCard.js";

export class Gallery {
  constructor() {
    this.container = null;
    this.photos = [];
  }

  render() {
    this.container = document.createElement("div");
    this.container.className = "gallery";
    this.container.id = "gallery";
    return this.container;
  }

  showMessage(text) {
    this.clearMessage();

    const message = document.createElement("p");
    message.className = "gallery__message";
    message.textContent = text;
    this.container.appendChild(message);
  }

  clearMessage() {
    const message = this.container.querySelector(".gallery__message");
    if (message) {
      message.remove();
    }
  }

  addPhotos(photos) {
    if (!this.container) return;

    this.clearMessage();

    photos.forEach((photo) => {
      const photoCard = new PhotoCard(photo);
      this.container.appendChild(photoCard.render());
    });

    this.photos = [...this.photos, ...photos];
  }

  clear() {
    if (this.container) {
      this.container.innerHTML = "";
      this.photos = [];
    }
  }

  getPhotos() {
    return this.photos;
  }
}
