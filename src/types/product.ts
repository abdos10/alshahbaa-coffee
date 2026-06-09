export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  image: {
    src: string;
    alt: string;
  };
  featured: boolean;
}
