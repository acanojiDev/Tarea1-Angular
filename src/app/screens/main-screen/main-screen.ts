import { Component } from '@angular/core';
import { Router} from "@angular/router";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-main-screen',
  imports: [FormsModule],
  templateUrl: './main-screen.html',
  styleUrl: './main-screen.scss',
})
export class MainScreen {
  inputTemporal: string = '';
  textoIntroducido: string = '';


  constructor(private router: Router){}

  changeScreen(screen: String) {
    this.router.navigate([screen]);
  }

  validarEnter(){
    this.textoIntroducido = this.inputTemporal;
    this.inputTemporal = '';
  }
}
