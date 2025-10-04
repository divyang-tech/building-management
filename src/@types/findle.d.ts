declare global {
  export type DistributiveOmit<Element, TOmitted extends keyof any> = Element extends any
    ? Omit<Element, TOmitted>
    : never;

  type YieldCallType<T> = ReturnType<T> extends PromiseLike<any> ? Awaited<ReturnType<T>> : ReturnType<T>;
}

export {};
