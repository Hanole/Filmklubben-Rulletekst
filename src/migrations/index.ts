import * as migration_20261016_185911 from './20261016_185911';
import * as migration_20261129_185908 from './20261129_185908';
import * as migration_20261202_200246 from './20261202_200246';
import * as migration_20261202_203041 from './20261202_203041';
import * as migration_20261204_181250 from './20261204_181250';

export const migrations = [
  {
    up: migration_20261016_185911.up,
    down: migration_20261016_185911.down,
    name: '20261016_185911',
  },
  {
    up: migration_20261129_185908.up,
    down: migration_20261129_185908.down,
    name: '20261129_185908',
  },
  {
    up: migration_20261202_200246.up,
    down: migration_20261202_200246.down,
    name: '20261202_200246',
  },
  {
    up: migration_20261202_203041.up,
    down: migration_20261202_203041.down,
    name: '20261202_203041',
  },
  {
    up: migration_20261204_181250.up,
    down: migration_20261204_181250.down,
    name: '20261204_181250'
  },
];
