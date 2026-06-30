import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor, TitleCasePipe } from '@angular/common';
import { finalize } from 'rxjs';
import { PokemonService, PokemonResponse } from './services/pokemon.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    NgFor,
    TitleCasePipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  pokemonName: string = '';
  pokemonData: PokemonResponse | null = null;
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private pokemonService: PokemonService) {}

  buscarPokemon() {
    const name = this.pokemonName.trim().toLowerCase();

    if (!name) {
      this.errorMessage = 'Escribe el nombre de un Pokémon';
      this.pokemonData = null;
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.pokemonData = null;

    this.pokemonService.getPokemonAbilities(name)
      .pipe(
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: (response) => {
          console.log('Respuesta del backend:', response);
          this.pokemonData = response;
        },
        error: (error) => {
          console.error('Error al consultar backend:', error);
          this.errorMessage = 'No se pudo obtener la información del Pokémon.';
        }
      });
  }
}