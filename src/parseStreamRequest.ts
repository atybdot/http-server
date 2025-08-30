import type { RequestStreamParser } from "../types";
import { parseRequestLine, type RequestLine } from "./parseRequestLine";
import { consumeStream } from "./utils/chunkConsumer";
import { decodeChunk } from "./utils/decodeChunk";


export async function parseRequestLineChunk({ data, bufferSize }: RequestStreamParser): Promise<0 | RequestLine> {

    let parserState: "waiting" | "done" = "waiting"
    const parsingDataState: string[] = [];
    let readerIndex = 0;

    while (parserState === "waiting") {
        const chunk = data instanceof ReadableStream ? await consumeStream(data) : decodeChunk(data.slice(readerIndex, readerIndex + bufferSize));
        if (chunk) {
            parsingDataState.push(chunk)
        }
        if (chunk === "\r\n") {
            break;
        }
        if (chunk === null) {
            console.log("Stream ended\nWainting for more data to arrive");
            break
        }
        const findEndOfHeaders = parsingDataState.join("").includes("\r\n")
        if (findEndOfHeaders) {
            parserState = "done"
            break
        }

        readerIndex += bufferSize;

    }
    if (parserState === "done") {
        return parseRequestLine(parsingDataState.join(""))
    }
    return 0
}