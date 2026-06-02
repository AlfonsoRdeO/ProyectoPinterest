const accessKey = import.meta.env.VITE_UNSPLASH_KEY;

export class UnsplashService {
  static async searchPhotos(query = "random", page = 1, perPage = 12) {
    try {
      const endpoint = query === "random" 
        ? `https://api.unsplash.com/photos/random?count=${perPage}&client_id=${accessKey}`
        : `https://api.unsplash.com/search/photos?query=${query}&page=${page}&per_page=${perPage}&client_id=${accessKey}`;
      
      const res = await fetch(endpoint);
      
      if (!res.ok) {
        throw new Error(`Error en la API: ${res.status}`);
      }
      
      const data = await res.json();
      
      // Para búsquedas, la respuesta tiene un array de results, para random es un array directo
      const photos = query === "random" ? data : data.results;
      
      return photos || [];
    } catch (error) {
      console.error("Error al obtener fotos:", error);
      return [];
    }
  }

  static formatPhotoData(photo) {
    return {
      id: photo.id,
      src: photo.urls.small,
      srcFull: photo.urls.full,
      alt: photo.alt_description || "Imagen de Unsplash",
      user: {
        name: photo.user.name,
        username: photo.user.username,
        profileImage: photo.user.profile_image.small,
        link: `https://unsplash.com/@${photo.user.username}`
      },
      likes: photo.likes,
      description: photo.description || photo.alt_description
    };
  }
}
