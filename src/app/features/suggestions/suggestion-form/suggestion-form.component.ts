import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
// Remplace
///*import { Suggestion } from 'src/app/models/suggestion';

// Par un chemin relatif


@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {
  suggestionForm!: FormGroup;
  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.suggestionForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.pattern('^[A-Z][a-zA-Z]*$')]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      category: ['', Validators.required],
      date: [{value: new Date().toISOString().split('T')[0], disabled: true}],
      status: [{value: 'en attente', disabled: true}]
    });
  }

  get f() { return this.suggestionForm.controls; }

  onSubmit() {
    if (this.suggestionForm.valid) {
      const newSuggestion: Suggestion = {
        id: Math.floor(Math.random() * 1000), // ou votre logique auto-incrément
        title: this.f.title.value,
        description: this.f.description.value,
        category: this.f.category.value,
        date: new Date(),
        status: 'en attente',
        nbLikes: 0
      };
      // ici, ajouter newSuggestion dans votre service ou tableau
      console.log(newSuggestion);
      this.router.navigate(['/suggestions']); // redirection
    }
  }
}
