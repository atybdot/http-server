import { test, expect } from "bun:test";
import { parseRequestLine } from "@/parseRequestLine";

test("Good GET Request line", () => {
  const r = parseRequestLine("GET / HTTP/1.1\r\nHost: localhost:42069\r\nUser-Agent: curl/7.81.0\r\nAccept: */*\r\n\r\n");

  expect(r).not.toBeNil();
  expect(r.method).toBe("GET");
  expect(r.requestTarget).toBe("/");
  expect(r.httpVersion).toBe("HTTP/1.1");

  try{
    const b = parseRequestLine("/coffee HTTP/1.1\r\nHost: localhost:42069\r\nUser-Agent: curl/7.81.0\r\nAccept: */*\r\n\r\n")
    expect(b).toThrowError(Error)
  } catch (e){}
});

test("Good GET Request line with path",()=>{

  const t = parseRequestLine("GET /coffee HTTP/1.1\r\nHost: localhost:42069\r\nUser-Agent: curl/7.81.0\r\nAccept: */*\r\n\r\n")
  expect(t).not.toBeNil()
  expect(t.method).toBe("GET")
  expect(t.requestTarget).toBe("/coffee")
  expect(t.httpVersion).toBe("HTTP/1.1")
})

test("Bad Request line", () => {
  try{
    const b = parseRequestLine("GET /coffee HTTP/1.0\r\nHost: localhost:42069\r\nUser-Agent: curl/7.81.0\r\nAccept: */*\r\n\r\n")
    expect(b).toThrowError(Error)
  } catch (e){}
})