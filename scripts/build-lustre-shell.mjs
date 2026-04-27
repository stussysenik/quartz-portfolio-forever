import fs from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const gleamDir = path.join(repoRoot, "gleam", "quartz_shell")
const gleamBin = path.join(repoRoot, ".tools", "gleam", "gleam")
const localBin = path.join(repoRoot, ".tools", "bin")
const gleamToolDir = path.join(repoRoot, ".tools", "gleam")
const outdir = path.relative(
  gleamDir,
  path.join(repoRoot, "quartz", "static", "lustre"),
)

const env = {
  ...process.env,
  PATH: `${localBin}${path.delimiter}${gleamToolDir}${path.delimiter}${process.env.PATH ?? ""}`,
}

runGleam(["deps", "download"])
patchLustreStylish()
runGleam([
  "run",
  "-m",
  "lustre/dev",
  "build",
  "quartz_shell",
  "--minify",
  "--no-html",
  `--outdir=${outdir}`,
])

function runGleam(args) {
  const result = spawnSync(gleamBin, args, {
    cwd: gleamDir,
    env,
    stdio: "inherit",
  })

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

function patchLustreStylish() {
  const packageRoot = path.join(
    gleamDir,
    "build",
    "packages",
    "lustre_stylish",
    "src",
    "lustre",
  )
  const stylishPath = path.join(packageRoot, "stylish.gleam")
  const internalStylePath = path.join(packageRoot, "stylish", "internal", "style.gleam")

  patchFile(
    internalStylePath,
    "fn inclusive_range(",
    `/// Common utility classes (alignments, spacing, etc.)
fn common_values() -> List(Class) {
  list.flatten([
    // Border width utilities (0-6px)
    list.range(0, 6)
      |> list.map(fn(x) {
        Class(".border-" <> int.to_string(x), [
          Prop("border-width", int.to_string(x) <> "px"),
        ])
      }),

    // Font size utilities (8-32px)
    list.range(8, 32)
      |> list.map(fn(i) {
        Class(".font-size-" <> int.to_string(i), [
          Prop("font-size", int.to_string(i) <> "px"),
        ])
      }),

    // Padding utilities (0-24px)
    list.range(0, 24)
      |> list.map(fn(i) {
        Class(".p-" <> int.to_string(i), [
          Prop("padding", int.to_string(i) <> "px"),
        ])
      }),
`,
    `fn inclusive_range(from start: Int, to end: Int) -> List(Int) {
  inclusive_range_loop(start, end, [])
  |> list.reverse
}

fn inclusive_range_loop(current: Int, end: Int, acc: List(Int)) -> List(Int) {
  case current > end {
    True -> acc
    False -> inclusive_range_loop(current + 1, end, [current, ..acc])
  }
}

/// Common utility classes (alignments, spacing, etc.)
fn common_values() -> List(Class) {
  list.flatten([
    // Border width utilities (0-6px)
    inclusive_range(0, 6)
      |> list.map(fn(x) {
        Class(".border-" <> int.to_string(x), [
          Prop("border-width", int.to_string(x) <> "px"),
        ])
      }),

    // Font size utilities (8-32px)
    inclusive_range(8, 32)
      |> list.map(fn(i) {
        Class(".font-size-" <> int.to_string(i), [
          Prop("font-size", int.to_string(i) <> "px"),
        ])
      }),

    // Padding utilities (0-24px)
    inclusive_range(0, 24)
      |> list.map(fn(i) {
        Class(".p-" <> int.to_string(i), [
          Prop("padding", int.to_string(i) <> "px"),
        ])
      }),
`,
  )

  patchFile(
    stylishPath,
    "fn modular_up(",
    `pub fn modular(base: Float, ratio: Float, step: Int) -> Float {
  case step {
    0 -> base
    s if s > 0 -> {
      list.range(1, s)
      |> list.fold(base, fn(acc, _) { acc *. ratio })
    }
    _ -> {
      list.range(step, -1)
      |> list.fold(base, fn(acc, _) { acc /. ratio })
    }
  }
}
`,
    `pub fn modular(base: Float, ratio: Float, step: Int) -> Float {
  case step {
    0 -> base
    s if s > 0 -> modular_up(base, ratio, s)
    _ -> modular_down(base, ratio, step)
  }
}

fn modular_up(base: Float, ratio: Float, step: Int) -> Float {
  case step <= 0 {
    True -> base
    False -> modular_up(base *. ratio, ratio, step - 1)
  }
}

fn modular_down(base: Float, ratio: Float, step: Int) -> Float {
  case step >= 0 {
    True -> base
    False -> modular_down(base /. ratio, ratio, step + 1)
  }
}
`,
  )
}

function patchFile(filePath, sentinel, original, replacement) {
  if (!fs.existsSync(filePath)) {
    return
  }

  const source = fs.readFileSync(filePath, "utf8")
  if (source.includes(sentinel)) {
    return
  }

  if (!source.includes(original)) {
    throw new Error(`Could not apply Lustre Stylish compatibility patch to ${filePath}`)
  }

  fs.writeFileSync(filePath, source.replace(original, replacement))
}
