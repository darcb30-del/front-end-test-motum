import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Ability {
  name: string;
  url: string;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonResponse {
  pokemon: string;
  id: number;
  abilities: Ability[];
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'http://localhost:3000/pokemon';

  constructor(private http: HttpClient) {}

  getPokemonAbilities(name: string): Observable<PokemonResponse> {
    return this.http.get<PokemonResponse>(`${this.apiUrl}/${name}`);
  }
}