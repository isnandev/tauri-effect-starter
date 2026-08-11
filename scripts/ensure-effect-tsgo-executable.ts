import { chmod } from "node:fs/promises"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"

if (process.platform !== "win32") {
  const require = createRequire(import.meta.url)
  const tsgoPackageJsonPath = require.resolve("@effect/tsgo/package.json")
  const tsgoRequire = createRequire(tsgoPackageJsonPath)
  const platformPackageName = `@effect/tsgo-${process.platform}-${process.arch}`
  const platformPackageJsonPath = tsgoRequire.resolve(`${platformPackageName}/package.json`)
  const platformPackageDirectory = dirname(platformPackageJsonPath)

  await Promise.all(
    ["tsc", "tsc-next"].map((binaryName) =>
      chmod(join(platformPackageDirectory, "lib", binaryName), 0o755)
    )
  )
}
