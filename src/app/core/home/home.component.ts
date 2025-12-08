import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  // ✅ CORRECTION ICI : styleUrl (singulier) devient styleUrls (pluriel) avec des crochets
  styleUrls: ['./home.component.css'] 
})
export class HomeComponent {

}