import { inject, Injectable, signal } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { AuthService } from './auth-service';

@Injectable({
    providedIn: 'root',
})
export class ChatHubService {
    private readonly _authService = inject(AuthService);

    private readonly _apiUrl = 'https://localhost:7209/';

    connection: signalR.HubConnection | null = null;
    isConnected = signal<boolean>(false);

    chatHistory = signal<string[]>([]);

    async connect(): Promise<void> {
        this.connection = new signalR.HubConnectionBuilder()
            .withUrl(this._apiUrl + 'chathub', {
                accessTokenFactory: () => this._authService.token() || '',
            })
            .withAutomaticReconnect()
            .build();

        this.listenToEvents();

        await this.connection.start();
        this.isConnected.set(true);
    }

    listenToEvents() {
        if (!this.connection) {
            return;
        }

        this.connection.on('NewClientArrived', (userid, username) => {
            const concat = `New client: ${username}`;
            this.chatHistory.update((old) => [...old, concat]);
        });

        this.connection.on('ReceiveChatMessage', (username, message) => {
            const concat = `${username}: ${message}`;
            this.chatHistory.update((old) => [...old, concat]);
        });
    }

    async sendMessage(message: string) {
        if (!this.connection) {
            return;
        }

        await this.connection.invoke('SendChatMessage', message);
    }
}
