import { BUFFER_SIZE } from "../constants";
import type { RequestStreamParser } from "../types";
import { parseHeader } from "./parseHeader";
import { parseRequestLine, type RequestLine } from "./parseRequestLine";
import { consumeStream } from "./utils/chunkConsumer";
import { ChunkReader } from "./utils/chunkReader";


const TEST_STR = "GET / HTTP/1.1\r\nHost: localhost:42069\r\nUser-Agent: curl/7.81.0\r\nAccept: */*\r\nContent-length: 50\r\n\r\n"
const stream = new ChunkReader(TEST_STR, BUFFER_SIZE).createReadableStream()

export async function parseRequestLineChunk({ data, bufferSize }: RequestStreamParser): Promise<0 | Map<string, string | Record<string, string>>> {

    const returnValues = new Map<string, string | Record<string, string>>()
    let parserState: "waiting" | "done" = "waiting"
    let parsedData: string = "";
    const requestLines = new Set<string>()
    let readerIndex = 0;

    while (parserState === "waiting" ) {
        const breakLoop = data instanceof ReadableStream ? false : (readerIndex >= data.length);
        if (breakLoop) {
            break
        }
        const chunk = data instanceof ReadableStream ? await consumeStream(data) : (data.slice(readerIndex, readerIndex + bufferSize).toString());

        }

        readerIndex += bufferSize;

    }
    // console.log(parserState);
    
    if (parserState === "done") {
        return parseRequestLine(parsingDataState.join(""))
    }

    return 0
}