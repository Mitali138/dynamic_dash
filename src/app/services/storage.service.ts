import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {

  save(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  load(key: string) {
    return JSON.parse(localStorage.getItem(key) || '[]');
  }
}
