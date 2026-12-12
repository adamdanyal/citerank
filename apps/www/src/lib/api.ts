/** The product's API. A local build points it at a stand-in with VITE_API_URL. */
export const API_URL: string = import.meta.env.VITE_API_URL || "https://api.citerank.com";
