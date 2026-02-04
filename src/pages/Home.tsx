import { useEffect, useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonLoading,
  IonCard,
  IonCardContent,
} from '@ionic/react';
import axios from 'axios';
import { Character, CharactersResponse } from '../types/Character';
import './Home.css';

const Home: React.FC = () => {
  // State management for characters, loading, and errors
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch characters from the Futurama API on component mount
   */
  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        setError(null);

        // API call with required parameters
        const response = await axios.get<CharactersResponse>(
          'https://futuramaapi.com/api/characters',
          {
            params: {
              orderBy: 'id',
              orderByDirection: 'asc',
              page: 1,
              size: 50,
            },
          }
        );

        // Extract characters from the response
        setCharacters(response.data.items);
      } catch (err) {
        console.error('Error fetching characters:', err);
        setError('Failed to load characters. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Futurama Characters</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Futurama Characters</IonTitle>
          </IonToolbar>
        </IonHeader>

        {/* Loading state */}
        <IonLoading isOpen={loading} message="Loading characters..." />

        {/* Error state */}
        {error && !loading && (
          <div className="container">
            <IonCard color="danger">
              <IonCardContent>
                <p>{error}</p>
              </IonCardContent>
            </IonCard>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && characters.length === 0 && (
          <div className="container">
            <IonCard>
              <IonCardContent>
                <p>No characters found.</p>
              </IonCardContent>
            </IonCard>
          </div>
        )}

        {/* Character list */}
        {!loading && !error && characters.length > 0 && (
          <IonList>
            {characters.map((character) => (
              <IonItem key={character.id} className="character-card">
                <IonAvatar slot="start">
                  <img 
                    src={character.image} 
                    alt={character.name}
                    onError={(e) => {
                      // Fallback for broken images
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=No+Image';
                    }}
                  />
                </IonAvatar>
                <IonLabel>
                  <div className="character-info">
                    <span className="character-name">{character.name}</span>
                    <span className="character-details">
                      Género: {character.gender}
                    </span>
                    <span className="character-details">
                      Estado: {character.status}
                    </span>
                  </div>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Home;
