import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private isLocalStorageAvailable(): boolean {
    try {
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  get(key: string): string | null {
    if (!this.isLocalStorageAvailable()) {
      return null;
    }
    return localStorage.getItem(key);
  }

  set(key: string, value: string): void {
    if (!this.isLocalStorageAvailable()) {
      return;
    }
    localStorage.setItem(key, value);
  }

  remove(key: string): void {
    if (!this.isLocalStorageAvailable()) {
      return;
    }
    localStorage.removeItem(key);
  }

  clear(): void {
    if (!this.isLocalStorageAvailable()) {
      return;
    }
    localStorage.clear();
  }
}

