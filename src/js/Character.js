export default class Character {
  constructor(name, type) {
    const allowedTypes = [
      'Bowman',
      'Swordsman',
      'Magician',
      'Daemon',
      'Undead',
      'Zombie',
    ];

    if (typeof name !== 'string' || name.length < 2 || name.length > 10) {
      throw new Error('Invalid name');
    }

    if (!allowedTypes.includes(type)) {
      throw new Error('Invalid type');
    }

    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
  }
}