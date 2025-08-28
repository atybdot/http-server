export function decodeChunk(params:ArrayBuffer | NodeJS.ArrayBufferView<ArrayBufferLike> | null | undefined, options?: {
    stream?: boolean | undefined;
}): string {
    return new TextDecoder().decode(params);
}