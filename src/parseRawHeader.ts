export interface RequestLine {
    method: string;
    requestTarget: string;
    httpVersion: string;
}
export function parseRequestLine(string:string): RequestLine {
    const lines = string.split('\r\n');
    const requestLine = lines[0]?.split(' ');
    if (requestLine?.length !== 3 || lines.length < 2) {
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