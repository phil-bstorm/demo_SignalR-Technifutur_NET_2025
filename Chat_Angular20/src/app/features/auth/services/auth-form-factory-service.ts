import { inject, Injectable } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Injectable({
    providedIn: 'root',
})
export class AuthFormFactoryService {
    private readonly _fb = inject(FormBuilder);

    public createLoginForm() {
        // Champs du formulaire
        const usernameControl = this._fb.control('', [
            Validators.required,
            Validators.minLength(2),
            Validators.maxLength(50),
        ]);

        // formulaire
        const loginForm = this._fb.group({
            username: usernameControl,
        });

        return loginForm;
    }
}
