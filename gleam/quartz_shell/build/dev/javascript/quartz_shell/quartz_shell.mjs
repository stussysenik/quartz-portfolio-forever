import * as $lustre from "../lustre/lustre.mjs";
import * as $component from "../lustre/lustre/component.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $el from "../lustre_stylish/lustre/stylish.mjs";
import * as $background from "../lustre_stylish/lustre/stylish/background.mjs";
import * as $border from "../lustre_stylish/lustre/stylish/border.mjs";
import * as $font from "../lustre_stylish/lustre/stylish/font.mjs";
import { Ok, toList, CustomType as $CustomType, makeError } from "./gleam.mjs";

const FILEPATH = "src/quartz_shell.gleam";

class Model extends $CustomType {
  constructor(kind, slug, title) {
    super();
    this.kind = kind;
    this.slug = slug;
    this.title = title;
  }
}

class SetKind extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class SetSlug extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class SetTitle extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

export const name = "quartz-lustre-shell";

function ink_muted() {
  return $el.rgb255(94, 91, 84);
}

function ink() {
  return $el.rgb255(17, 17, 17);
}

function main_line(model) {
  let _block;
  let $ = model.slug;
  if ($ === "") {
    _block = "portfolio system";
  } else {
    _block = model.slug;
  }
  let lead = _block;
  let _block$1;
  let $1 = model.title;
  if ($1 === "") {
    _block$1 = "default layout restored";
  } else {
    _block$1 = model.title;
  }
  let detail = _block$1;
  return $el.row(
    toList([$el.width($el.fill), $el.spacing(10)]),
    toList([
      $el.el(
        toList([$font.size(15), $font.bold, $font.color(ink())]),
        $el.text(lead),
      ),
      $el.el(
        toList([$el.align_right, $font.size(13), $font.color(ink_muted())]),
        $el.text(detail),
      ),
    ]),
  );
}

function micro_label(copy) {
  return $el.el(
    toList([
      $font.size(11),
      $font.medium,
      $font.letter_spacing(1.0),
      $font.color(ink_muted()),
    ]),
    $el.text(copy),
  );
}

function paper() {
  return $el.rgb255(247, 246, 241);
}

function ink_soft() {
  return $el.rgba255(17, 17, 17, 0.28);
}

function shell_view(model) {
  return $el.el(
    toList([
      $el.width($el.fill),
      $el.padding_each(0, 0, 12, 0),
      $border.width_each(new $border.WidthEachConfig(0, 0, 1, 0)),
      $border.solid,
      $border.color(ink_soft()),
      $background.color(paper()),
      $font.family(toList([$font.typeface("Inter"), $font.sans_serif])),
    ]),
    $el.column(
      toList([$el.width($el.fill), $el.spacing(6)]),
      toList([
        $el.row(
          toList([$el.width($el.fill), $el.spacing(10)]),
          toList([
            micro_label(model.kind),
            $el.el(toList([$el.align_right]), micro_label("QUARTZ x LUSTRE")),
          ]),
        ),
        main_line(model),
      ]),
    ),
  );
}

function view(model) {
  return $el.layout(toList([]), shell_view(model));
}

function update(model, message) {
  if (message instanceof SetKind) {
    let kind = message[0];
    return [new Model(kind, model.slug, model.title), $effect.none()];
  } else if (message instanceof SetSlug) {
    let slug = message[0];
    return [new Model(model.kind, slug, model.title), $effect.none()];
  } else {
    let title = message[0];
    return [new Model(model.kind, model.slug, title), $effect.none()];
  }
}

function init(_) {
  return [new Model("NOTE", "", ""), $effect.none()];
}

function shell() {
  return $lustre.component(
    init,
    update,
    view,
    toList([
      $component.adopt_styles(false),
      $component.on_attribute_change(
        "data-kind",
        (value) => { return new Ok(new SetKind(value)); },
      ),
      $component.on_attribute_change(
        "data-slug",
        (value) => { return new Ok(new SetSlug(value)); },
      ),
      $component.on_attribute_change(
        "data-title",
        (value) => { return new Ok(new SetTitle(value)); },
      ),
    ]),
  );
}

export function main() {
  let $ = $lustre.register(shell(), name);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "quartz_shell",
      22,
      "main",
      "Pattern match failed, no pattern matched the value.",
      { value: $, start: 382, end: 431, pattern_start: 393, pattern_end: 398 }
    )
  }
  return undefined;
}
