import "./PhotoCard.css";

export class PhotoCard {
  constructor(photo) {
    this.photo = photo;
  }

  render() {
    const card = document.createElement("div");
    card.className = "photo-card";

    const imageContainer = document.createElement("div");
    imageContainer.className = "photo-card__image-container";

    const img = document.createElement("img");
    img.src = this.photo.src;
    img.alt = this.photo.alt;
    img.className = "photo-card__image";
    img.loading = "lazy";

    const overlay = document.createElement("div");
    overlay.className = "photo-card__overlay";

    const userInfo = document.createElement("div");
    userInfo.className = "photo-card__user-info";

    const userProfileImg = document.createElement("img");
    userProfileImg.src = this.photo.user.profileImage;
    userProfileImg.alt = this.photo.user.name;
    userProfileImg.className = "photo-card__user-image";

    const userName = document.createElement("div");
    userName.className = "photo-card__user-name";
    userName.textContent = this.photo.user.name;

    const likes = document.createElement("span");
    likes.className = "photo-card__likes";
    likes.textContent = `❤️ ${this.photo.likes}`;

    userInfo.appendChild(userProfileImg);
    userInfo.appendChild(userName);
    userInfo.appendChild(likes);

    overlay.appendChild(userInfo);
    imageContainer.appendChild(img);
    imageContainer.appendChild(overlay);
    card.appendChild(imageContainer);

    return card;
  }
}
