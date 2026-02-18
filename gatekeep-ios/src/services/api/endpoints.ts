export const endpoints = {
  featuredTrails: '/api/trail/featured',
  searchTrails: '/api/trail/search',
  createTrail: '/api/trail/new',
  trailById: (id: string) => `/api/trail/${id}`,
};
