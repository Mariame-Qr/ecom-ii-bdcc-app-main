# Guide d'installation du Frontend Angular

Ce dossier contient les fichiers sources générés pour votre application Angular.

## 1. Prérequis
Assurez-vous d'avoir Node.js et Angular CLI installés.
```bash
npm install -g @angular/cli
```

## 2. Création du projet
À la racine de votre dossier global (au même niveau que `billing-service`), lancez :
```bash
ng new ecom-web-app
cd ecom-web-app
npm install sockjs-client stompjs
```

## 3. Intégration des fichiers
Copiez le contenu du dossier `frontend-resources/src/app` vers `ecom-web-app/src/app`.

## 4. Configuration finale
Modifiez `src/app/app.module.ts` pour inclure `HttpClientModule` et déclarer les composants.

Exemple :
```typescript
import { HttpClientModule } from '@angular/common/http';
import { BillsComponent } from './components/bills/bills.component';
import { ProductsComponent } from './components/products/products.component';

@NgModule({
  declarations: [
    AppComponent,
    BillsComponent,
    ProductsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule // Important
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

Et dans `app.component.ts`, injectez le `WebSocketService` pour activer l'écoute globale :
```typescript
import { Component } from '@angular/core';
import { WebSocketService } from './services/websocket.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ecom-web-app';
  constructor(private webSocketService: WebSocketService) {}
}
```

## 5. Lancement
```bash
ng serve
```
Accédez à `http://localhost:4200`.

