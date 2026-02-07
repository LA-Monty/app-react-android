import React, { useState } from 'react'; // <--- IMPORTANTE: Importar useState
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonList } from '@ionic/react';

const Tabla: React.FC = () => {
  // El Hook useState SIEMPRE debe ir dentro del componente
  const [numeroTabla, setNumeroTabla] = useState<number>(0);

  const generarTabla = () => {
    const filas = [];
    for (let i = 1; i <= 13; i++) {
      filas.push(
        <IonItem key={i}>
          <IonLabel>{numeroTabla} x {i} = {numeroTabla * i}</IonLabel>
        </IonItem>
      );
    }
    return filas;
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tabla de Multiplicar</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Introduce un número</IonLabel>
          <IonInput 
            type="number" 
            value={numeroTabla} 
            onIonChange={e => setNumeroTabla(parseInt(e.detail.value! || '0'))}
          />
        </IonItem>

        <IonList>
          {generarTabla()}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tabla; // <--- No olvides el export