/** Un compte à rebours que l'on peut mettre en pause. */
export class Clock {
  total = 0;
  #left = 0;
  #startedAt: number | null = null;
  #timer: NodeJS.Timeout | undefined;
  #onEnd: () => void = (): void => undefined;

  get left(): number {
    return this.#startedAt === null
      ? this.#left
      : Math.max(0, this.#left - (performance.now() - this.#startedAt));
  }

  get isPaused(): boolean {
    return this.#startedAt === null && this.#left > 0;
  }

  start(milliseconds: number, onEnd: () => void): void {
    this.stop();
    this.total = this.#left = milliseconds;
    this.#onEnd = onEnd;
    this.resume();
  }

  /** Avance la fin, par exemple quand tout le monde a répondu. */
  shorten(milliseconds: number): void {
    if (this.#startedAt === null || this.left <= milliseconds) return;
    clearTimeout(this.#timer);
    this.#timer = setTimeout(this.#end, milliseconds);
  }

  pause(): void {
    if (this.#startedAt === null) return;
    this.#left = Math.max(1, this.left);
    this.#startedAt = null;
    clearTimeout(this.#timer);
  }

  resume(): void {
    if (this.#startedAt !== null || this.#left === 0) return;
    this.#startedAt = performance.now();
    this.#timer = setTimeout(this.#end, this.#left);
  }

  stop(): void {
    clearTimeout(this.#timer);
    this.#startedAt = null;
    this.#left = this.total = 0;
  }

  readonly #end = (): void => {
    this.stop();
    this.#onEnd();
  };
}
