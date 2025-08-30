/**
 * Parses single http headers string into a Map of key-value pair.
 */
export function parseHeader(request: String): Map<string, string> {
  if (request.endsWith("\r\n")) {
    throw new Error("Bad Request 400\nInvalid header format: ends with CRLF");
  }
  const headers = new Map<string, string>();

  const keyConstrains = /^[A-Za-z0-9!#$%&'*+\-.\^_`|~]+$/;
  const line = request.trim();
  const colonIndex = line.indexOf(":");
  if (line[colonIndex - 1] === " ") {
    throw new Error(
      "Bad Request 400\nInvalid header format: space between colon and filed name"
    );
  }

  const key = line.slice(0, colonIndex).trim().toLowerCase();
  if (!keyConstrains.test(key)) {
    throw new Error(
      "Bad Request 400\nInvalid header format: invalid characters in field name"
    );
  }
  const value = line.slice(colonIndex + 1).trim();
  if (!headers.has(key)) {
    headers.set(key, value);
  } else {
    const existingValue = headers.get(key);
    headers.set(key, existingValue + ", " + value);
  }

  return headers;
}
