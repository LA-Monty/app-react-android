import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonButton, IonText } from '@ionic/react';

const Sumadora: React.FC = () => {
  const [num1, setNum1] = useState<number>(0);
  const [num2, setNum2] = useState<number>(0);
  const [resultado, setResultado] = useState<number>(0);

  const realizarSuma = () => {
    setResultado(num1 + num2);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Sumadora</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Número 1</IonLabel>
          <IonInput type="number" onIonChange={e => setNum1(parseInt(e.detail.value! || '0'))} />
        </IonItem>
        <IonItem>
          <IonLabel position="stacked">Número 2</IonLabel>
          <IonInput type="number" onIonChange={e => setNum2(parseInt(e.detail.value! || '0'))} />
        </IonItem>
        <IonButton expand="block" onClick={realizarSuma}>Sumar</IonButton>
        
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <IonText color="primary">
            <h1>Resultado: {resultado}</h1>
          </IonText>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Sumadora;