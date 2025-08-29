export interface RequestStreamParser{
    data : ReadableStream<Uint8Array<ArrayBufferLike>> | Buffer<ArrayBufferLike>;
    bufferSize: number;
}