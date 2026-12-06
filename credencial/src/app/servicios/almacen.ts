import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export type Membresia = 'basica' | 'plus' | 'premium';

export interface Credencial {
  nombre: string;
  membresia: Membresia;
  foto: string | null;
}

const LLAVE = 'credencial';

@Injectable({ providedIn: 'root' })
export class Almacen {
  readonly credencial = signal<Credencial | null>(null);

  async cargar(): Promise<void> {
    const { value } = await Preferences.get({ key: LLAVE });
    this.credencial.set(value ? (JSON.parse(value) as Credencial) : null);
  }

  async guardar(c: Credencial): Promise<void> {
    await Preferences.set({ key: LLAVE, value: JSON.stringify(c) });
    this.credencial.set(c);
  }

  async borrar(): Promise<void> {
    await Preferences.remove({ key: LLAVE });
    this.credencial.set(null);
  }
}