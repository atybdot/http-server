export class ChunkReader {
  private data: string;
  private numBytesPerRead: number;
  private pos: number;

  constructor(data: string, numBytesPerRead: number) {
    this.data = data;
    this.numBytesPerRead = numBytesPerRead;
    this.pos = 0;
  }

  createReadableStream(): ReadableStream<Uint8Array> {
    const encoder = new TextEncoder();
    const dataAsBytes = encoder.encode(this.data);

    return new ReadableStream({
      pull: (controller) => {
        if (this.pos >= dataAsBytes.length) {
          controller.close();
          return;
        }

        const endIndex = this.pos + this.numBytesPerRead;
        const chunk = dataAsBytes.slice(this.pos, endIndex);
        this.pos = endIndex;

        controller.enqueue(chunk);
      },
    });
  }
}