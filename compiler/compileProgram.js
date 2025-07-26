import { parseProgram__lavascript__deno } from "./parseProgram.js";

async function compileProgram__lavascript__deno({
  programStartPath,
}) {
  __compileProgram({
    parseProgram__: parseProgram__lavascript__deno,
    programStartPath,
  });
}

function __compileProgram({
  parseProgram__,
  programStartPath,
}) {
  var programModules = parseProgram__({
    programStartPath,
  });
}

export { compileProgram__lavascript__deno };
