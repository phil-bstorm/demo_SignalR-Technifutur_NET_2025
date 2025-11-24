import { Routes } from '@angular/router';
import { connectedGuard } from '@core/guards/connected-guard';
import { ChatPage } from '@features/chat/pages/chat-page/chat-page';

export const routes: Routes = [
    {
        path: '',
        component: ChatPage,
        canActivate: [connectedGuard],
    },
    {
        path: 'auth/login',
        loadComponent: () =>
            import('@features/auth/pages/login-page/login-page').then(
                (c) => c.LoginPage,
            ),
    },
];
