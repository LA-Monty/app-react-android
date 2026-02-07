import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonItem, IonLabel, IonInput, IonText, IonButton } from '@ionic/react';

const Traductor: React.FC = () => {
  const [numero, setNumero] = useState<number | null>(null);
  const [letras, setLetras] = useState<string>('');

  const unidades = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const decenas = ['', 'diez', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const especiales = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
  const centenas = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

  const convertirALetras = (num: number) => {
    if (num < 1 || num > 1000) return 'Ingrese un número entre 1 y 1000';
    if (num === 1000) return 'mil';
    if (num === 100) return 'cien';

    let resultado = '';
    let n = num;

    // Centenas
    if (n >= 100) {
      resultado += centenas[Math.floor(n / 100)] + ' ';
      n %= 100;
    }

    // Decenas y Unidades
    if (n >= 10 && n <= 19) {
      resultado += especiales[n - 10];
    } else {
      let d = Math.floor(n / 10);
      let u = n % 10;
      if (d > 0) {
        if (d === 2 && u > 0) resultado += 'veinti' + unidades[u];
        else if (u > 0) resultado += decenas[d] + ' y ' + unidades[u];
        else resultado += decenas[d];
      } else {
        resultado += unidades[u];
      }
    }
    return resultado.trim();
  };

  const procesar = () => {
    if (numero !== null) setLetras(convertirALetras(numero));
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>Traductor</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Número (1-1000)</IonLabel>
          <IonInput type="number" onIonChange={e => setNumero(parseInt(e.detail.value!))} />
        </IonItem>
        <IonButton expand="block" onClick={procesar}>Traducir</IonButton>
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <IonText color="secondary"><h2>{letras}</h2></IonText>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Traductor;