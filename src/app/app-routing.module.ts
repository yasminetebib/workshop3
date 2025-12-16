// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importer les composants pour le routage statique
import { HomeComponent } from './core/home/home.component';
import { ListSuggestionComponent } from './core/list-suggestion/list-suggestion.component';
import { NotfoundComponent } from './core/notfound/notfound.component'; 

const routes: Routes = [
  // Route par défaut (redirect)
  { path: '', redirectTo: '/home', pathMatch: 'full' }, 
  
  // Routes statiques
  { path: 'home', component: HomeComponent },
  { path: 'listSuggestion', component: ListSuggestionComponent },
  
  // Routes Lazy Loaded (pour la Partie 2)
  // Ces routes seront ajoutées par la commande CLI plus tard
  
  // Route 404
  { path: '**', component: NotfoundComponent } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
import { SuggestionFormComponent } from './features/suggestions/suggestion-form/suggestion-form.component';

const routes: Routes = [
  { path: 'add-suggestion', component: SuggestionFormComponent },
  { path: '', redirectTo: '/suggestions', pathMatch: 'full' },
export class AppRoutingModule { }