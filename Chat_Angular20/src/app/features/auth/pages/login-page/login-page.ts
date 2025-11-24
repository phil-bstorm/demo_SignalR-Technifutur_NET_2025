import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth-service';
import { AuthFormFactoryService } from '@features/auth/services/auth-form-factory-service';

@Component({
    selector: 'app-login-page',
    imports: [ReactiveFormsModule],
    templateUrl: './login-page.html',
    styleUrl: './login-page.scss',
})
export class LoginPage {
    private readonly _authFormFactory = inject(AuthFormFactoryService);
    private readonly _authService = inject(AuthService);
    private readonly _router = inject(Router);

    loginForm: FormGroup;
    usernameControl: FormControl;

    constructor() {
        const form = this._authFormFactory.createLoginForm();
        this.loginForm = form;
        this.usernameControl = form.controls.username;
    }

    async submit() {
        if (this.loginForm.valid) {
            const username: string = this.loginForm.value.username!;
            try {
                await this._authService.login(username);
                this._router.navigate(['/']);
            } catch (e) {
                console.error(e);
            }
        }
    }
}
