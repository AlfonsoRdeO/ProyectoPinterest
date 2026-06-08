import "./style.css";
import { Header } from "./components/Header/Header.js";
import { SearchBar } from "./components/SearchBar/SearchBar.js";
import { Gallery } from "./components/Gallery/Gallery.js";
import { Footer } from "./components/Footer/Footer.js";
import { UnsplashService } from "./services/unsplash.js";

class PinterestApp {
  constructor() {
    this.currentQuery = "random";
    this.currentPage = 1;
    this.isLoading = false;
    this.hasMore = true;
    this.perPage = 12;
  }

  async init() {
    const root = document.getElementById("root");

    const header = new Header(() => this.resetApp());
    root.appendChild(header.render());

    const main = document.createElement("main");
    main.className = "app-main";

    this.searchBar = new SearchBar((query) => this.performSearch(query));
    main.appendChild(this.searchBar.render());

    this.gallery = new Gallery();
    main.appendChild(this.gallery.render());

    root.appendChild(main);

    const footer = new Footer();
    root.appendChild(footer.render());

    await this.loadPhotos();

    window.addEventListener("scroll", () => this.handleScroll());
  }

  async loadPhotos() {
    if (this.isLoading || !this.hasMore) return;

    this.isLoading = true;

    const photos = await UnsplashService.searchPhotos(
      this.currentQuery,
      this.currentPage,
      this.perPage
    );

    if (photos.length === 0) {
      this.hasMore = false;

      if (this.gallery.getPhotos().length === 0) {
        this.gallery.showMessage(
          "No se encontraron imágenes. Comprueba tu conexión o la clave de la API."
        );
      }
    } else {
      const formattedPhotos = photos.map((photo) =>
        UnsplashService.formatPhotoData(photo)
      );
      this.gallery.addPhotos(formattedPhotos);
      this.currentPage++;
    }

    this.isLoading = false;
  }

  async performSearch(query) {
    this.currentQuery = query;
    this.currentPage = 1;
    this.hasMore = true;
    this.gallery.clear();
    this.searchBar.clear();
    await this.loadPhotos();
  }

  async resetApp() {
    this.currentQuery = "random";
    this.currentPage = 1;
    this.hasMore = true;
    this.gallery.clear();
    this.searchBar.clear();
    await this.loadPhotos();
  }

  handleScroll() {
    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - 500
    ) {
      this.loadPhotos();
    }
  }
}

const app = new PinterestApp();
app.init();
