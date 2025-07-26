function readModuleBytes__deno({
  modulePath,
}) {
  return Deno.readFile(modulePath);
}

export { readModuleBytes__deno };
