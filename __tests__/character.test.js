import Character from '../src/js/Character';
import Bowerman from '../src/js/Bowerman';

test('creates character correctly', () => {
  const char = new Character('Hero', 'Bowman');

  expect(char.name).toBe('Hero');
  expect(char.type).toBe('Bowman');
  expect(char.health).toBe(100);
  expect(char.level).toBe(1);
});

test('invalid name throws error', () => {
  expect(() => new Character('A', 'Bowman')).toThrow();
  expect(() => new Character('VeryLongName123', 'Bowman')).toThrow();
});

test('invalid type throws error', () => {
  expect(() => new Character('Hero', 'Invalid')).toThrow();
});

test('bowerman stats', () => {
  const bowman = new Bowerman('Robin');

  expect(bowman.attack).toBe(25);
  expect(bowman.defence).toBe(25);
});