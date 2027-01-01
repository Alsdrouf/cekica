/** Un compte à rebours que l'on peut mettre en pause. */
export class Clock {
  total = 0;
  #left = 0;
  #startedAt: number | null = null;
  #timer: NodeJS.Timeout | undefined;
  #onEnd: () => void = (): void => undefined;
  /** Ce qu'il doit rester au moment de prévenir, le prochain d'abord. */
  #marks: number[] = [];
  #markTimer: NodeJS.Timeout | undefined;
  #onMark: () => void = (): void => undefined;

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

  /** Prévient en route, par exemple à 50 % du temps. La pause les retarde aussi. */
  notify(percents: readonly number[], onMark: () => void): void {
    this.#marks = percents
      .map((percent) => this.total * (1 - percent / 100))
      .filter((left) => left < this.left)
      .sort((a, b) => b - a);
    this.#onMark = onMark;
    this.#waitForMark();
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
    clearTimeout(this.#markTimer);
  }

  resume(): void {
    if (this.#startedAt !== null || this.#left === 0) return;
    this.#startedAt = performance.now();
    this.#timer = setTimeout(this.#end, this.#left);
    this.#waitForMark();
  }

  stop(): void {
    clearTimeout(this.#timer);
    clearTimeout(this.#markTimer);
    this.#marks = [];
    this.#startedAt = null;
    this.#left = this.total = 0;
  }

  #waitForMark(): void {
    clearTimeout(this.#markTimer);
    const [mark] = this.#marks;
    if (mark === undefined || this.#startedAt === null) return;
    this.#markTimer = setTimeout((): void => {
      this.#marks.shift();
      this.#onMark();
      this.#waitForMark();
    }, this.left - mark);
  }

  readonly #end = (): void => {
    this.stop();
    this.#onEnd();
  };
}
