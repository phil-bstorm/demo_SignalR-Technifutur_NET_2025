import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '@core/services/auth-service';
import { ChatHubService } from '@core/services/chat-hub-service';

@Component({
    selector: 'app-chat-page',
    imports: [FormsModule],
    templateUrl: './chat-page.html',
    styleUrl: './chat-page.scss',
})
export class ChatPage {
    private readonly _authService = inject(AuthService);
    private readonly _chatHubService = inject(ChatHubService);

    isConnected = this._chatHubService.isConnected;
    chatHistory = this._chatHubService.chatHistory;

    username = this._authService.username;

    chatInput = '';

    onConnectBtn() {
        this._chatHubService.connect();
    }

    onSendMessage() {
        this._chatHubService.sendMessage(this.chatInput.trim());
        this.chatInput = '';
    }
}
