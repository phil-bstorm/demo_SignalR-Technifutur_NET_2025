import { HttpClient } from '@angular/common/http';
import { Token } from '@angular/compiler';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { LoginResponse } from '@core/models/auth-api.model';
import { jwtDecode } from 'jwt-decode';
import { firstValueFrom } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private readonly _httpClient = inject(HttpClient);
    private readonly _apiUrl = 'https://localhost:7209/';

    private _token = signal<string | null>(null);
    token = this._token.asReadonly();

    private _username = signal<string | null>(null);
    username = this._username.asReadonly();

    isConnected = computed(() => !!this._token());

    constructor() {
        const localtoken = localStorage.getItem('token');
        if (localtoken) {
            this._token.set(localtoken);
        }

        effect(() => {
            const tk = this._token();

            if (tk) {
                localStorage.setItem('token', tk);

                // decode jwt -> stocker le username
                const decode = jwtDecode<Token>(tk);
                this._username.set(
                    // @ts-ignore
                    decode[
                        'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'
                    ],
                );
            } else {
                localStorage.removeItem('token');
                this._username.set(null);
            }
        });
    }

    async login(username: string) {
        const response = await firstValueFrom(
            this._httpClient.post<LoginResponse>(this._apiUrl + 'Auth/login', {
                Username: username,
            }),
        );

        this._token.set(response.token);
    }
}
