import { PhotoCard } from "./PhotoCard.js";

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

  addPhotos(photos) {
    if (!this.container) return;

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
