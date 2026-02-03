import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { HttpClientService } from '../../../http-configuration/http/http-client.service';
import { INotification } from '../../models/notification';
import { AuthService } from '../auth/auth.service';
import { IMessage } from '../../models/message';
import {
  IMessageFailed,
  IMessageSent,
  IUserStatusChanged,
} from '../../models/signalR';

@Injectable({
  providedIn: 'root',
})
export class SignalRService {
  private hubConnection!: signalR.HubConnection;
  private connectionPromise: Promise<void> | undefined;
  constructor(
    private readonly http: HttpClientService,
    private readonly authService: AuthService
  ) {}
  startConnection(): Promise<void> {
    if (!this.connectionPromise) {
      this.hubConnection = new signalR.HubConnectionBuilder()
        .withUrl(this.http.fullRequestURL('/realtimeHub'), {
          accessTokenFactory: () => `${this.authService.getToken()}`,
        })
        .withAutomaticReconnect()
        .build();
      this.connectionPromise = this.hubConnection
        .start()
        .then(() => console.log('Connection Started'))
        .catch((err) => {
          console.error('Connection Error:', err);
          this.connectionPromise = undefined!;
        });
    }
    return this.connectionPromise;
  }
  onReceiveNotification(callback: (notification: INotification) => void) {
    this.hubConnection.on('NewNotification', callback);
  }
  onUserStatusChanged(
    callback: (userStatusChanged: IUserStatusChanged) => void
  ) {
    this.hubConnection.on('UserStatusChanged', callback);
  }
  sendMessage(senderId: number, receiverId: number, message: string) {
    this.hubConnection.invoke('SendMessage', senderId, receiverId, message);
  }
  onSendMessage(callback: (messageSent: IMessageSent) => void) {
    this.hubConnection.on('MessageSent', callback);
  }
  onMessageFailed(callback: (messageFailed: IMessageFailed) => void) {
    this.hubConnection.on('MessageFailed', callback);
  }
  onReceiveMessage(callback: (message: IMessage) => void) {
    this.hubConnection.on('ReceiveMessage', callback);
  }
  startOrStopTyping(receiverId: number, isTyping: boolean) {
    this.hubConnection.invoke('StartOrStopTyping', receiverId, isTyping);
  }
  onReceiveTypingFlag(callback: (isTyping: boolean) => void) {
    this.hubConnection.on('Typing', callback);
  }
  onMessagesDelivered(callback: () => void) {
    this.hubConnection.on('MessagesDelivered', callback);
  }
  markAllMessagesAsRead(senderId: number, receiverId: number) {
    this.hubConnection.invoke('MarkMessagesAsRead', senderId, receiverId);
  }
  onMessagesRead(callback: () => void) {
    this.hubConnection.on('MessagesRead', callback);
  }
  async joinChat(receiverId: number) {
    await this.startConnection();
    this.hubConnection.invoke('JoinChat', receiverId);
  }
  leaveChat() {
    this.hubConnection.invoke('LeaveChat');
  }
  deleteMessage(messageId: number) {
    this.hubConnection.invoke('DeleteMessage', messageId);
  }
  onDeleteMessage(callback: (messageId: number) => void) {
    this.hubConnection.on('MessageDeleted', callback);
  }
  onMessageDeleteOrUpdateFailed(callback: () => void) {
    this.hubConnection.on('MessageDeleteOrUpdateFailed', callback);
  }
  updateMessage(messageId: number, message: string) {
    this.hubConnection.invoke('UpdateMessage', messageId, message);
  }
  onMessageUpdated(callback: (message: IMessage) => void) {
    this.hubConnection.on('MessageUpdated', callback);
  }
  stopConnection(): void {
    if (this.hubConnection) {
      this.hubConnection.stop().then(() => console.log('Connection Stopped'));
      this.connectionPromise = undefined!;
    }
  }
}
