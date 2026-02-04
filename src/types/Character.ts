/**
 * Interface representing a Futurama character from the API
 */
export interface Character {
  id: number;
  name: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  status: 'ALIVE' | 'DEAD' | 'UNKNOWN';
  species: string;
  createdAt: string;
  image: string;
}

/**
 * Interface for the API response structure
 */
export interface CharactersResponse {
  items: Character[];
}
