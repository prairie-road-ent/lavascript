import { compileProgram__lavascript__deno } from "../../../compiler/compileProgram.js";
import * as Path from "jsr:@std/path";

await compileProgram__lavascript__deno({
  programStartPath: Path.join(
    Path.dirname(
      Path.fromFileUrl(
        import.meta.url,
      ),
    ),
    "../start.ls",
  ),
});
