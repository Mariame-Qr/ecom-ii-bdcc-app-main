import { Injectable } from '@angular/core';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private client!: Client;

  constructor() {
    // Initialisation différée pour ne pas bloquer l'injection de dépendance
  }

  public connect() {
    try {
      this.client = new Client({
        webSocketFactory: () => new SockJS('http://localhost:8085/ws'),
        onConnect: () => {
          this.client.subscribe('/topic/notifications', (message) => {
            if (message.body) {
              console.log('Notification reçue:', message.body);
              alert('NOTIFICATION TEMPS RÉEL: ' + message.body);
            }
          });
        },
        onStompError: (frame) => {
          console.error('Broker reported error: ' + frame.headers['message']);
          console.error('Additional details: ' + frame.body);
        },
        debug: (str) => {
          console.log(str);
        }
      });

      this.client.activate();
    } catch (e) {
      console.error("Erreur critique lors de l'initialisation WebSocket:", e);
    }
  }
}

