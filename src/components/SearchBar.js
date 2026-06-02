export class SearchBar {
  constructor(onSearch) {
    this.onSearch = onSearch;
  }

  render() {
    const searchContainer = document.createElement("div");
    searchContainer.className = "search-bar";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "search-bar__input";
    input.placeholder = "Buscar imágenes...";
    input.id = "searchInput";

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && input.value.trim()) {
        this.onSearch(input.value.trim());
      }
    });

    searchContainer.appendChild(input);
    return searchContainer;
  }

  clear() {
    const input = document.getElementById("searchInput");
    if (input) {
      input.value = "";
    }
  }

  getValue() {
    const input = document.getElementById("searchInput");
    return input ? input.value : "";
  }
}
