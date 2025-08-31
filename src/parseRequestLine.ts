export interface RequestLine {
    method: string;
    requestTarget: string;
    httpVersion: string;
}
export function parseRequestLine(string:string): RequestLine {
    const requestLine = string.split(' ');
    if (requestLine?.length !== 3) {
        throw new Error("Invalid Request line");
    }
    const method = requestLine[0] ?? "";
    const requestTarget = requestLine[1] ?? "";
    const httpVersion = requestLine[2] ?? "";
    if (httpVersion !== "HTTP/1.1") {
        throw new Error("Unsupported HTTP version");
    }
    return {method, requestTarget, httpVersion};
}