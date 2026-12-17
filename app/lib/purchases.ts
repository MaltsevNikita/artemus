'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { GroupKey } from '@/app/data/courses';

export type Purchases = Partial<Record<GroupKey, boolean>>;

const STORAGE_KEY = 'artemus_purchases';
const CHANGE_EVENT = 'artemus:purchases';

const EMPTY: Purchases = {};

let cache: Purchases = EMPTY;
let loaded = false;

function load(): Purchases {
  if (loaded) return cache;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) cache = JSON.parse(raw) as Purchases;
  } catch {
    // localStorage может быть недоступен (приватный режим, квота) — работаем без сохранения
    cache = EMPTY;
  }
  return cache;
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

/** На сервере покупок нет — они появляются после гидрации */
function getServerSnapshot(): Purchases {
  return EMPTY;
}

export function usePurchases() {
  const purchases = useSyncExternalStore(subscribe, load, getServerSnapshot);

  const buy = useCallback((group: GroupKey) => {
    const next: Purchases = { ...load(), [group]: true };
    cache = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // оплата остаётся доступной до перезагрузки страницы
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { purchases, buy };
}
