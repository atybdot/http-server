import { decodeChunk } from "./decodeChunk";

export async function consumeStream(stream: ReadableStream<Uint8Array<ArrayBufferLike>>) {
    const reader = stream.getReader();
    const result = await reader.read();

    if (result.done) {
        return null;
    }
    const chunk = result.value;
    reader.releaseLock()
    const charChunk = decodeChunk(chunk);
    return charChunk;
}