import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonAvatar } from '@ionic/react';
import React from 'react';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Página Inicial</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonCard>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <IonAvatar style={{ width: '150px', height: '175px' }}>
              <img alt="Foto Perfil" src="public/assets/mifoto.jpg" />
            </IonAvatar>
          </div>
          <IonCardHeader style={{ textAlign: 'center' }}>
            <IonCardTitle>Luis Montoya</IonCardTitle>
            <IonCardSubtitle>Desarrollador de Software</IonCardSubtitle>
          </IonCardHeader>
          <IonCardContent style={{ textAlign: 'center' }}>
            <p><strong>Correo:</strong> l.montoya@ejemplo.com</p>
            <p><strong>Nacionalidad:</strong> Dominicano / Costarricense</p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

// ESTA LÍNEA ES LA QUE QUITA EL ERROR EN APP.TSX
export default Home;