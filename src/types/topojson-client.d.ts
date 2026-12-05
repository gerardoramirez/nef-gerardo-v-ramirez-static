declare module 'topojson-client' {
  export function feature(
    topology: unknown,
    object: unknown,
  ): {
    features: Array<{
      id?: string | number;
      properties?: { name?: string };
      type: string;
      geometry: unknown;
    }>;
  };
}
