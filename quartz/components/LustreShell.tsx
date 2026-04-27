import { h } from "preact"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

type LustreShellOptions = {
  kind?: "note" | "index"
}

export default ((opts?: LustreShellOptions) => {
  const kind = (opts?.kind ?? "note").toUpperCase()

  const LustreShell: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
    const title = fileData.frontmatter?.title ?? ""
    const slug = fileData.slug ?? ""

    return h("quartz-lustre-shell", {
      class: classNames(displayClass, "lustre-shell-host"),
      "data-kind": kind,
      "data-slug": slug,
      "data-title": title,
    })
  }

  LustreShell.css = `
quartz-lustre-shell.lustre-shell-host {
  display: block;
  margin: 0 0 1rem 0;
}
`

  return LustreShell
}) satisfies QuartzComponentConstructor<LustreShellOptions | undefined>
