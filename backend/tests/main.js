const axios = require('axios');
const { expect } = require('chai');

describe('PokeAPI - Pokémon Pikachu', () => {
  const url = 'https://pokeapi.co/api/v2/pokemon/pikachu';
  const expectedType = 'electric';
  let data;

  before(async () => {
    const response = await axios.get(url);
    expect(response.status).to.equal(200);
    data = response.data;
  });

  it('should have a non-empty moves array', () => {
    expect(data.moves).to.be.an('array').that.is.not.empty;
    const numberOfMoves = data.moves.length;
    console.log(`Pikachu tiene ${numberOfMoves} movimientos`);
    expect(numberOfMoves).to.be.a('number').that.is.above(0);
  });

  it('should include "electric" as one of the Pokémon types', () => {
    const types = data.types.map(item => item.type.name);
    const actualType = types.join(', ');
    console.log(`Pikachu es de tipo: ${actualType}`);
    expect(types).to.include(expectedType);
  });
});
