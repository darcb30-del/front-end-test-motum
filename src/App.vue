<script setup>
import { ref } from "vue";
import axios from "axios";

const pokemon = ref("");
const abilities = ref([]);
const error = ref("");

const buscarPokemon = async () => {
  try {
    error.value = "";
    abilities.value = [];

    const response = await axios.get(
      `http://localhost:3000/pokemon/${pokemon.value}`
    );

    abilities.value = response.data.abilities;

  } catch (err) {
    error.value = "Pokémon no encontrado";
  }
};
</script>

<template>
  <div class="container">
    <h1>Buscador de Pokémon</h1>

    <input
      v-model="pokemon"
      placeholder="Escribe un Pokémon"
    />

    <button @click="buscarPokemon">
      Buscar
    </button>

    <div v-if="abilities.length">
      <h2>Habilidades:</h2>

      <ul>
        <li v-for="ability in abilities" :key="ability">
          {{ ability }}
        </li>
      </ul>
    </div>

    <p v-if="error">
      {{ error }}
    </p>
  </div>
</template>

<style>
.container {
  text-align: center;
  margin-top: 50px;
}

input {
  padding: 10px;
  margin-right: 10px;
}

button {
  padding: 10px;
  cursor: pointer;
}
</style>