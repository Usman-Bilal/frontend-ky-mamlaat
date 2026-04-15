/**
 * Node-only env hydration (dynamic import so Edge bundles never load `node:fs`).
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return
  const { hydrateConsultLlmEnvFromDisk } = await import(
    "./lib/instrumentation-env-hydrate"
  )
  hydrateConsultLlmEnvFromDisk()
}
