import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
  IonNote,
} from '@ionic/react';

import { useLocation } from 'react-router-dom';
import { 
  addOutline, addSharp, 
  personOutline, personSharp, 
  textOutline, textSharp, 
  gridOutline, gridSharp, 
  videocamOutline, videocamSharp 
} from 'ionicons/icons';
import './Menu.css';

interface AppPage {
  url: string;
  iosIcon: string;
  mdIcon: string;
  title: string;
}

const appPages: AppPage[] = [
  {
    title: 'Página Inicial',
    url: '/page/Home',
    iosIcon: personOutline,
    mdIcon: personSharp
  },
  {
    title: 'Sumadora',
    url: '/page/Sumadora',
    iosIcon: addOutline,
    mdIcon: addSharp
  },
  {
    title: 'Traductor',
    url: '/page/Traductor',
    iosIcon: textOutline,
    mdIcon: textSharp
  },
  {
    title: 'Tabla de Multiplicar',
    url: '/page/Tabla',
    iosIcon: gridOutline,
    mdIcon: gridSharp
  },
  {
    title: 'Experiencia Personal',
    url: '/page/Experiencia',
    iosIcon: videocamOutline,
    mdIcon: videocamSharp
  }
];

const Menu: React.FC = () => {
  const location = useLocation();

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list">
          <IonListHeader>Mi Práctica</IonListHeader>
          <IonNote>Luis Montoya - Programador</IonNote>
          {appPages.map((appPage, index) => {
            return (
              <IonMenuToggle key={index} autoHide={false}>
                <IonItem className={location.pathname === appPage.url ? 'selected' : ''} routerLink={appPage.url} routerDirection="none" lines="none" detail={false}>
                  <IonIcon aria-hidden="true" slot="start" ios={appPage.iosIcon} md={appPage.mdIcon} />
                  <IonLabel>{appPage.title}</IonLabel>
                </IonItem>
              </IonMenuToggle>
            );
          })}
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;