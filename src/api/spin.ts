export async function spin(reelCount: number, bandLength: number): Promise<number[]> {
  return Array.from({ length: reelCount }, () => Math.floor(Math.random() * bandLength));
}
