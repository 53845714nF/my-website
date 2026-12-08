import type { ReactiveController, ReactiveControllerHost } from "lit";

type Listener = () => void;

/** Minimal observable value shared between components. */
export class Store<T> {
  #value: T;
  #listeners = new Set<Listener>();

  constructor(initial: T) {
    this.#value = initial;
  }

  get value(): T {
    return this.#value;
  }

  set(next: T) {
    if (Object.is(next, this.#value)) return;
    this.#value = next;
    this.#listeners.forEach((l) => l());
  }

  subscribe(listener: Listener): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }
}

/** Re-renders the host whenever one of the given stores changes. */
export class StoreController implements ReactiveController {
  #stores: Store<unknown>[];
  #unsubscribe: (() => void)[] = [];
  #host: ReactiveControllerHost;

  constructor(host: ReactiveControllerHost, ...stores: Store<unknown>[]) {
    this.#host = host;
    this.#stores = stores;
    host.addController(this);
  }

  hostConnected() {
    this.#unsubscribe = this.#stores.map((s) => s.subscribe(() => this.#host.requestUpdate()));
  }

  hostDisconnected() {
    this.#unsubscribe.forEach((u) => u());
    this.#unsubscribe = [];
  }
}
