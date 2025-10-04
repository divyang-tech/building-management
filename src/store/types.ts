import type { DbState } from '../db/reducer';

//TODO: create enum for redux state root-keys
export interface RootState {
  db: DbState;
}
