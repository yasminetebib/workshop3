import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; // 👈 NOUVEL IMPORT ICI

// ... autres imports de composants ...

@NgModule({
  // ... declarations ...
  imports: [
    CommonModule,
    RouterModule,
    FormsModule // 👈 AJOUTER ICI
  ],
  // ... exports ...
})
export class CoreModule { }