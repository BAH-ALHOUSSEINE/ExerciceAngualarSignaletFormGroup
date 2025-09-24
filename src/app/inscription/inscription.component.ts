import { LowerCasePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, effect, signal } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
@Component({
  selector: 'app-inscription',

  imports: [ReactiveFormsModule, FormsModule, MatListModule, MatSidenavModule, MatMenuModule, UpperCasePipe, MatToolbar, MatButton, MatToolbarModule, MatButtonModule, MatIconModule],   // 👈 important
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css'],
})
export class InscriptionComponent {

  loginForm = new FormGroup({
    nom: new FormControl('', [Validators.required, Validators.maxLength(6)]),
    prenom: new FormControl('', [Validators.required, Validators.maxLength(6)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    datenaissance: new FormControl('', [Validators.required])
  });

  menu: string[] = ["riz", "boisson", "dessert"];

  name: String | undefined;

  number = signal(12);
  number1 = signal(12);
  resultat = computed(() => this.number() + this.number1());




  constructor() {
    effect(() => {
      console.log("la valeur de number a changé" + this.number);
    });
  }

  //Declaration de type 

  numer1?: number;
  numer2?: number;
  chaine?: string;

  tab?: string[];
  tab1?: number[];

  addnumer(x: number, y: number) {
    let z = x + y;
    console.log("La somme est " + z);
  }



  test() {
    console.log(this.resultat());
    this.number.set(2);
    // this.number1.update(x => x + 1);

    //  console.log(this.number());
  }

  onSubmit() {

    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
      console.log(this.loginForm.value.nom);
      console.log(this.name); // récupère {email, password}
    } else {
      console.log("Formulaire invalide");
    }

  }

  selectedMenu: string[] = [];

  // Cette fonction sera appelée uniquement quand on coche/décoche
  checkMenu(item: string, event: any) {
    if (event.target.checked) {
      this.selectedMenu.push(item); // ajoute si coché
    } else {
      this.selectedMenu = this.selectedMenu.filter(i => i !== item); // retire si décoché
    }
    console.log(this.selectedMenu);
  }
}
