import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  
   onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form Values:', form.value);
    }
    alert('Login Successful!');
  }

}

