#! /bin/env bun

const f = Bun.file("src/assets/msg.txt");
const allBytes = await f.bytes(); // Read all bytes from the file
let str = ""; // var to hold a single line
for (let i = 0; i < allBytes.length; i++) {
  const pArr = allBytes.slice(i, i + 1); // slicing array such that it will contain only one item since TextDecoder only accepts array.
  const txt = new TextDecoder().decode(pArr);
  if (txt === "\n") {
    console.log(str);
    str = "";
  } else {
    str += txt;
  }
}
