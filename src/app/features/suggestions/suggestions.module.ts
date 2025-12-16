import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';  // ← important
import { SuggestionsRoutingModule } from './suggestions-routing.module';
import { SuggestionListComponent } from './suggestion-list/suggestion-list.component';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';
 import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    //*SuggestionListComponent,
   //* SuggestionDetailsComponent
  ],
 imports: [
  CommonModule,
  SuggestionsRoutingModule,
  RouterModule,       // ← virgule ajoutée
  ReactiveFormsModule // nécessaire pour les formulaires réactifs
]



 

})
export class SuggestionsModule { }
