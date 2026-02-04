import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import './Home.css';

const Home: React.FC = () => {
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
        <div className="container">
          <h2>Welcome to Futurama Characters App</h2>
          <p>Loading characters...</p>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
