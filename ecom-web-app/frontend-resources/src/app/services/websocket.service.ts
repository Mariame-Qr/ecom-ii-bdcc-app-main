import { Injectable } from '@angular/core';
import * as Stomp from 'stompjs';
import * as SockJS from 'sockjs-client';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  public stompClient: any;
  public msg = [];

  constructor() {
    this.initializeWebSocketConnection();
  }

  initializeWebSocketConnection() {
    // Connexion directe au Notification Service (ou via Gateway si configuré)
    // Ici on tape directement sur le service notification pour l'exemple WebSocket
    // Note: Pour passer par la Gateway, il faudrait configurer le routing WebSocket
    const serverUrl = 'http://localhost:8085/ws';
    const ws = new SockJS(serverUrl);
    this.stompClient = Stomp.over(ws);

    const that = this;
    this.stompClient.connect({}, function(frame: any) {
      that.stompClient.subscribe('/topic/notifications', (message: any) => {
        if (message.body) {
          console.log('Notification reçue:', message.body);
          alert('NOTIFICATION TEMPS RÉEL: ' + message.body);
        }
      });
    });
  }
}

