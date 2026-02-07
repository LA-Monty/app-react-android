import React from 'react'; 
import { IonApp, IonRouterOutlet, IonSplitPane, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';
import Menu from './components/Menu';

import Home from './pages/Home';
import Sumadora from './pages/Sumadora';
import Traductor from './pages/Traductor';
import Tabla from './pages/Tabla';
import Experiencia from './pages/Experiencia';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Theme variables */
import '@ionic/react/css/palettes/dark.system.css';
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <IonSplitPane contentId="main">
          {/* El componente Menu debe estar configurado con estas mismas URLs */}
          <Menu />
<IonRouterOutlet id="main">
  {/* Redirección inicial limpia */}
  <Route exact path="/">
    <Redirect to="/page/Home" />
  </Route>

  {/* Rutas fijas: eliminamos el exact={true} si da problemas */}
  <Route path="/page/Home" component={Home} exact />
  <Route path="/page/Sumadora" component={Sumadora} exact />
  <Route path="/page/Traductor" component={Traductor} exact />
  <Route path="/page/Tabla" component={Tabla} exact />
  <Route path="/page/Experiencia" component={Experiencia} exact />
</IonRouterOutlet>
        </IonSplitPane>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;