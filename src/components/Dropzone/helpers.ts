export function formatTimeLeft(loaded: number, total: number, startTime: number) {
  const now = Date.now();
  const elapsed = (now - startTime) / 1000;
  const speed = loaded / elapsed;

  if (speed <= 0) return '0 sec';

  const remainingBytes = total - loaded;
  const secondsLeft = Math.ceil(remainingBytes / speed);

  if (secondsLeft <= 0) return '0 sec';

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  if (hours > 0) {
    return `${hours} hour${hours > 1 ? 's' : ''} ${minutes} min`;
  } else if (minutes > 0) {
    return `${minutes} min ${seconds} sec`;
  } else {
    return `${seconds} sec`;
  }
}
