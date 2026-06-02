import "./style.css";
import { Header } from "./components/Header.js";
import { SearchBar } from "./components/SearchBar.js";
import { Gallery } from "./components/Gallery.js";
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

    // Crear Header
    const header = new Header(() => this.resetApp());
    root.appendChild(header.render());

    // Crear SearchBar
    this.searchBar = new SearchBar((query) => this.performSearch(query));
    root.appendChild(this.searchBar.render());

    // Crear Gallery
    this.gallery = new Gallery();
    root.appendChild(this.gallery.render());

    // Cargar imágenes iniciales
    await this.loadPhotos();

    // Scroll infinito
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

// Inicializar la aplicación
const app = new PinterestApp();
app.init();

