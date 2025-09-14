const API_BASE_URL = '/api';

export const API_ROUTES = {
  ABOUT_US: `${API_BASE_URL}/about-us`,
  NEWS: {
    getNews: (pageNumber: number = 1, pageSize: number = 6, searchTerm: string = '') => {
      const params = new URLSearchParams({
        pageNumber: String(pageNumber),
        pageSize: String(pageSize),
      });
      if (searchTerm.trim()) {
        params.append('searchTerm', searchTerm.trim());
      }
      return `${API_BASE_URL}/news?${params.toString()}`;
    },
    getNewsById: (id: number | string) => `${API_BASE_URL}/news/${id}`,
  },
  LOCATIONS: {
    getLocations: (pageNumber: number = 1, pageSize: number = 5) => {
        const params = new URLSearchParams({
            pageNumber: String(pageNumber),
            pageSize: String(pageSize),
        });
        return `${API_BASE_URL}/locations?${params.toString()}`;
    },
    getLocationById: (id: number | string) => `${API_BASE_URL}/locations/${id}`,
  },
  PRODUCTS: {
    getProducts: (page: number = 1, pageSize: number = 8, categoryId?: number | string) => {
      const params = new URLSearchParams({
        pageNumber: String(page),
        pageSize: String(pageSize),
      });
      if (categoryId) {
        params.append('categoryId', String(categoryId));
      }
      return `${API_BASE_URL}/products?${params.toString()}`;
    },
    getProductById: (id: number | string) => `${API_BASE_URL}/products/${id}`,
  },
  CATEGORIES: {
    getAll: () => `${API_BASE_URL}/categories`,
  }
};