export interface Flower {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  imageUrl: string;
  season: string;
  bloomMonths: string[];
  symbolism: string;
}

export interface IdentificationResult {
  commonName: string;
  scientificName: string;
  fact: string;
}
