import * as $int from "../../../../gleam_stdlib/gleam/int.mjs";
import * as $list from "../../../../gleam_stdlib/gleam/list.mjs";
import * as $string from "../../../../gleam_stdlib/gleam/string.mjs";
import {
  toList,
  Empty as $Empty,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "../../../gleam.mjs";
import * as $classes from "../../../lustre/stylish/internal/classes.mjs";

export class Root extends $CustomType {}
export const StyleClasses$Root = () => new Root();
export const StyleClasses$isRoot = (value) => value instanceof Root;

export class Any extends $CustomType {}
export const StyleClasses$Any = () => new Any();
export const StyleClasses$isAny = (value) => value instanceof Any;

export class Single extends $CustomType {}
export const StyleClasses$Single = () => new Single();
export const StyleClasses$isSingle = (value) => value instanceof Single;

export class Row extends $CustomType {}
export const StyleClasses$Row = () => new Row();
export const StyleClasses$isRow = (value) => value instanceof Row;

export class Column extends $CustomType {}
export const StyleClasses$Column = () => new Column();
export const StyleClasses$isColumn = (value) => value instanceof Column;

export class Paragraph extends $CustomType {}
export const StyleClasses$Paragraph = () => new Paragraph();
export const StyleClasses$isParagraph = (value) => value instanceof Paragraph;

export class Page extends $CustomType {}
export const StyleClasses$Page = () => new Page();
export const StyleClasses$isPage = (value) => value instanceof Page;

export class Text extends $CustomType {}
export const StyleClasses$Text = () => new Text();
export const StyleClasses$isText = (value) => value instanceof Text;

export class Grid extends $CustomType {}
export const StyleClasses$Grid = () => new Grid();
export const StyleClasses$isGrid = (value) => value instanceof Grid;

export class Spacer extends $CustomType {}
export const StyleClasses$Spacer = () => new Spacer();
export const StyleClasses$isSpacer = (value) => value instanceof Spacer;

export class Top extends $CustomType {}
export const Alignment$Top = () => new Top();
export const Alignment$isTop = (value) => value instanceof Top;

export class Bottom extends $CustomType {}
export const Alignment$Bottom = () => new Bottom();
export const Alignment$isBottom = (value) => value instanceof Bottom;

export class Right extends $CustomType {}
export const Alignment$Right = () => new Right();
export const Alignment$isRight = (value) => value instanceof Right;

export class Left extends $CustomType {}
export const Alignment$Left = () => new Left();
export const Alignment$isLeft = (value) => value instanceof Left;

export class CenterX extends $CustomType {}
export const Alignment$CenterX = () => new CenterX();
export const Alignment$isCenterX = (value) => value instanceof CenterX;

export class CenterY extends $CustomType {}
export const Alignment$CenterY = () => new CenterY();
export const Alignment$isCenterY = (value) => value instanceof CenterY;

export class Above extends $CustomType {}
export const Location$Above = () => new Above();
export const Location$isAbove = (value) => value instanceof Above;

export class Below extends $CustomType {}
export const Location$Below = () => new Below();
export const Location$isBelow = (value) => value instanceof Below;

export class OnRight extends $CustomType {}
export const Location$OnRight = () => new OnRight();
export const Location$isOnRight = (value) => value instanceof OnRight;

export class OnLeft extends $CustomType {}
export const Location$OnLeft = () => new OnLeft();
export const Location$isOnLeft = (value) => value instanceof OnLeft;

export class Within extends $CustomType {}
export const Location$Within = () => new Within();
export const Location$isWithin = (value) => value instanceof Within;

export class Behind extends $CustomType {}
export const Location$Behind = () => new Behind();
export const Location$isBehind = (value) => value instanceof Behind;

export class Self extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const SelfDescriptor$Self = ($0) => new Self($0);
export const SelfDescriptor$isSelf = (value) => value instanceof Self;
export const SelfDescriptor$Self$0 = (value) => value[0];

export class Content extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const ContentDescriptor$Content = ($0) => new Content($0);
export const ContentDescriptor$isContent = (value) => value instanceof Content;
export const ContentDescriptor$Content$0 = (value) => value[0];

export class Intermediate extends $CustomType {
  constructor(selector, props, closing, others) {
    super();
    this.selector = selector;
    this.props = props;
    this.closing = closing;
    this.others = others;
  }
}
export const Intermediate$Intermediate = (selector, props, closing, others) =>
  new Intermediate(selector, props, closing, others);
export const Intermediate$isIntermediate = (value) =>
  value instanceof Intermediate;
export const Intermediate$Intermediate$selector = (value) => value.selector;
export const Intermediate$Intermediate$0 = (value) => value.selector;
export const Intermediate$Intermediate$props = (value) => value.props;
export const Intermediate$Intermediate$1 = (value) => value.props;
export const Intermediate$Intermediate$closing = (value) => value.closing;
export const Intermediate$Intermediate$2 = (value) => value.closing;
export const Intermediate$Intermediate$others = (value) => value.others;
export const Intermediate$Intermediate$3 = (value) => value.others;

class Prop extends $CustomType {
  constructor(name, value) {
    super();
    this.name = name;
    this.value = value;
  }
}

class Child extends $CustomType {
  constructor(selector, rules) {
    super();
    this.selector = selector;
    this.rules = rules;
  }
}

class AllChildren extends $CustomType {
  constructor(selector, rules) {
    super();
    this.selector = selector;
    this.rules = rules;
  }
}

class Supports extends $CustomType {
  constructor(condition, properties) {
    super();
    this.condition = condition;
    this.properties = properties;
  }
}

class Descriptor extends $CustomType {
  constructor(selector, rules) {
    super();
    this.selector = selector;
    this.rules = rules;
  }
}

class Adjacent extends $CustomType {
  constructor(selector, rules) {
    super();
    this.selector = selector;
    this.rules = rules;
  }
}

class Batch extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class Class extends $CustomType {
  constructor(selector, rules) {
    super();
    this.selector = selector;
    this.rules = rules;
  }
}

/**
 * All alignment options
 */
export function alignments() {
  return toList([
    new Top(),
    new Bottom(),
    new Right(),
    new Left(),
    new CenterX(),
    new CenterY(),
  ]);
}

/**
 * All location options
 */
export function locations() {
  return toList([
    new Above(),
    new Below(),
    new OnRight(),
    new OnLeft(),
    new Within(),
    new Behind(),
  ]);
}

/**
 * Helper to create a CSS class selector
 */
export function dot(class$) {
  return "." + class$;
}

/**
 * Get the CSS class name for a self alignment descriptor
 */
export function self_name(desc) {
  let $ = desc[0];
  if ($ instanceof Top) {
    return dot($classes.align_top);
  } else if ($ instanceof Bottom) {
    return dot($classes.align_bottom);
  } else if ($ instanceof Right) {
    return dot($classes.align_right);
  } else if ($ instanceof Left) {
    return dot($classes.align_left);
  } else if ($ instanceof CenterX) {
    return dot($classes.align_center_x);
  } else {
    return dot($classes.align_center_y);
  }
}

/**
 * Get the CSS class name for a content alignment descriptor
 */
export function content_name(desc) {
  let $ = desc[0];
  if ($ instanceof Top) {
    return dot($classes.content_top);
  } else if ($ instanceof Bottom) {
    return dot($classes.content_bottom);
  } else if ($ instanceof Right) {
    return dot($classes.content_right);
  } else if ($ instanceof Left) {
    return dot($classes.content_left);
  } else if ($ instanceof CenterX) {
    return dot($classes.content_center_x);
  } else {
    return dot($classes.content_center_y);
  }
}

/**
 * Create an empty intermediate representation
 */
export function empty_intermediate(selector, closing) {
  return new Intermediate(selector, toList([]), closing, toList([]));
}

/**
 * Render rules using intermediate representation
 * 
 * @ignore
 */
function render_rules(intermediate, rules_to_render) {
  let parent_selector;
  parent_selector = intermediate.selector;
  return $list.fold(
    rules_to_render,
    intermediate,
    (rendered, rule) => {
      let r_selector;
      let r_props;
      let r_closing;
      let r_others;
      r_selector = rendered.selector;
      r_props = rendered.props;
      r_closing = rendered.closing;
      r_others = rendered.others;
      if (rule instanceof Prop) {
        let name = rule.name;
        let val = rule.value;
        return new Intermediate(
          r_selector,
          listPrepend([name, val], r_props),
          r_closing,
          r_others,
        );
      } else if (rule instanceof Child) {
        let child = rule.selector;
        let child_rules = rule.rules;
        return new Intermediate(
          r_selector,
          r_props,
          r_closing,
          listPrepend(
            render_rules(
              empty_intermediate((parent_selector + " > ") + child, ""),
              child_rules,
            ),
            r_others,
          ),
        );
      } else if (rule instanceof AllChildren) {
        let child = rule.selector;
        let child_rules = rule.rules;
        return new Intermediate(
          r_selector,
          r_props,
          r_closing,
          listPrepend(
            render_rules(
              empty_intermediate((parent_selector + " ") + child, ""),
              child_rules,
            ),
            r_others,
          ),
        );
      } else if (rule instanceof Supports) {
        let props = rule.properties;
        let prop = rule.condition[0];
        let value = rule.condition[1];
        let support_selector = (((("@supports (" + prop) + ":") + value) + ") {") + parent_selector;
        return new Intermediate(
          r_selector,
          r_props,
          r_closing,
          listPrepend(
            new Intermediate(support_selector, props, "\n}", toList([])),
            r_others,
          ),
        );
      } else if (rule instanceof Descriptor) {
        let descriptor = rule.selector;
        let descriptor_rules = rule.rules;
        return new Intermediate(
          r_selector,
          r_props,
          r_closing,
          listPrepend(
            render_rules(
              empty_intermediate(parent_selector + descriptor, ""),
              descriptor_rules,
            ),
            r_others,
          ),
        );
      } else if (rule instanceof Adjacent) {
        let selector = rule.selector;
        let adj_rules = rule.rules;
        return new Intermediate(
          r_selector,
          r_props,
          r_closing,
          listPrepend(
            render_rules(
              empty_intermediate((parent_selector + " + ") + selector, ""),
              adj_rules,
            ),
            r_others,
          ),
        );
      } else {
        let batched = rule[0];
        return new Intermediate(
          r_selector,
          r_props,
          r_closing,
          listPrepend(
            render_rules(empty_intermediate(parent_selector, ""), batched),
            r_others,
          ),
        );
      }
    },
  );
}

/**
 * Render a single class rule (compact)
 * 
 * @ignore
 */
function render_class_compact_intermediate(selector, props, closing) {
  if (props instanceof $Empty) {
    return "";
  } else {
    let _block;
    let _pipe = props;
    let _pipe$1 = $list.map(
      _pipe,
      (pair) => { return ((pair[0] + ":") + pair[1]) + ";"; },
    );
    _block = $string.join(_pipe$1, "");
    let values = _block;
    return (((selector + "{") + values) + closing) + "}";
  }
}

function render_intermediate_compact(intermediate) {
  let selector;
  let props;
  let closing;
  let others;
  selector = intermediate.selector;
  props = intermediate.props;
  closing = intermediate.closing;
  others = intermediate.others;
  let class_str = render_class_compact_intermediate(selector, props, closing);
  let _block;
  let _pipe = others;
  let _pipe$1 = $list.map(_pipe, render_intermediate_compact);
  _block = $string.join(_pipe$1, "");
  let others_str = _block;
  return class_str + others_str;
}

/**
 * Render list of classes to CSS string (compact format)
 * 
 * @ignore
 */
function render_compact(style_classes) {
  let _pipe = style_classes;
  let _pipe$1 = $list.fold_right(
    _pipe,
    toList([]),
    (existing, class$) => {
      let name;
      let style_rules;
      name = class$.selector;
      style_rules = class$.rules;
      return listPrepend(
        render_rules(empty_intermediate(name, ""), style_rules),
        existing,
      );
    },
  );
  let _pipe$2 = $list.map(_pipe$1, render_intermediate_compact);
  return $string.join(_pipe$2, "");
}

/**
 * Viewport rules
 */
export function viewport_rules() {
  return "html, body {\n    height: 100%;\n    width: 100%;\n} ";
}

/**
 * Font variant helper
 * 
 * @ignore
 */
function font_variant(var$) {
  return toList([
    new Class(
      ".v-" + var$,
      toList([new Prop("font-feature-settings", ("\"" + var$) + "\"")]),
    ),
    new Class(
      (".v-" + var$) + "-off",
      toList([new Prop("font-feature-settings", ("\"" + var$) + "\" 0")]),
    ),
  ]);
}

function inclusive_range_loop(loop$current, loop$end, loop$acc) {
  while (true) {
    let current = loop$current;
    let end = loop$end;
    let acc = loop$acc;
    let $ = current > end;
    if ($) {
      return acc;
    } else {
      loop$current = current + 1;
      loop$end = end;
      loop$acc = listPrepend(current, acc);
    }
  }
}

function inclusive_range(start, end) {
  let _pipe = inclusive_range_loop(start, end, toList([]));
  return $list.reverse(_pipe);
}

/**
 * Common utility classes (alignments, spacing, etc.)
 * 
 * @ignore
 */
function common_values() {
  return $list.flatten(
    toList([
      (() => {
        let _pipe = inclusive_range(0, 6);
        return $list.map(
          _pipe,
          (x) => {
            return new Class(
              ".border-" + $int.to_string(x),
              toList([new Prop("border-width", $int.to_string(x) + "px")]),
            );
          },
        );
      })(),
      (() => {
        let _pipe = inclusive_range(8, 32);
        return $list.map(
          _pipe,
          (i) => {
            return new Class(
              ".font-size-" + $int.to_string(i),
              toList([new Prop("font-size", $int.to_string(i) + "px")]),
            );
          },
        );
      })(),
      (() => {
        let _pipe = inclusive_range(0, 24);
        return $list.map(
          _pipe,
          (i) => {
            return new Class(
              ".p-" + $int.to_string(i),
              toList([new Prop("padding", $int.to_string(i) + "px")]),
            );
          },
        );
      })(),
      toList([
        new Class(".v-smcp", toList([new Prop("font-variant", "small-caps")])),
        new Class(".v-smcp-off", toList([new Prop("font-variant", "normal")])),
      ]),
      font_variant("zero"),
      font_variant("onum"),
      font_variant("liga"),
      font_variant("dlig"),
      font_variant("ordn"),
      font_variant("tnum"),
      font_variant("afrc"),
      font_variant("frac"),
    ]),
  );
}

/**
 * Generate alignment rules for both content and self alignment
 * This creates Descriptor rules for content alignment classes and Child rules for self alignment
 * 
 * @ignore
 */
function describe_alignment(values) {
  return new Batch(
    $list.flat_map(
      alignments(),
      (alignment) => {
        let $ = values(alignment);
        let content;
        let indiv;
        content = $[0];
        indiv = $[1];
        return toList([
          new Descriptor(content_name(new Content(alignment)), content),
          new Child(
            dot($classes.any),
            toList([new Descriptor(self_name(new Self(alignment)), indiv)]),
          ),
        ]);
      },
    ),
  );
}

/**
 * Generate grid alignment rules (similar to describe_alignment but simpler)
 * 
 * @ignore
 */
function grid_alignments(values) {
  return new Batch(
    $list.flat_map(
      alignments(),
      (alignment) => {
        return toList([
          new Child(
            dot($classes.any),
            toList([
              new Descriptor(self_name(new Self(alignment)), values(alignment)),
            ]),
          ),
        ]);
      },
    ),
  );
}

/**
 * Element description rules - used in multiple places
 * 
 * @ignore
 */
function el_description() {
  return toList([
    new Prop("display", "flex"),
    new Prop("flex-direction", "column"),
    new Prop("white-space", "pre"),
    new Descriptor(
      dot($classes.has_behind),
      toList([
        new Prop("z-index", "0"),
        new Child(dot($classes.behind), toList([new Prop("z-index", "-1")])),
      ]),
    ),
    new Descriptor(
      dot($classes.se_button),
      toList([
        new Child(
          dot($classes.text),
          toList([
            new Descriptor(
              dot($classes.height_fill),
              toList([new Prop("flex-grow", "0")]),
            ),
            new Descriptor(
              dot($classes.width_fill),
              toList([new Prop("align-self", "auto !important")]),
            ),
          ]),
        ),
      ]),
    ),
    new Child(
      dot($classes.height_content),
      toList([new Prop("height", "auto")]),
    ),
    new Child(
      dot($classes.height_fill),
      toList([new Prop("flex-grow", "100000")]),
    ),
    new Child(dot($classes.width_fill), toList([new Prop("width", "100%")])),
    new Child(
      dot($classes.width_fill_portion),
      toList([new Prop("width", "100%")]),
    ),
    new Child(
      dot($classes.width_content),
      toList([new Prop("align-self", "flex-start")]),
    ),
    describe_alignment(
      (alignment) => {
        if (alignment instanceof Top) {
          return [
            toList([new Prop("justify-content", "flex-start")]),
            toList([
              new Prop("margin-bottom", "auto !important"),
              new Prop("margin-top", "0 !important"),
            ]),
          ];
        } else if (alignment instanceof Bottom) {
          return [
            toList([new Prop("justify-content", "flex-end")]),
            toList([
              new Prop("margin-top", "auto !important"),
              new Prop("margin-bottom", "0 !important"),
            ]),
          ];
        } else if (alignment instanceof Right) {
          return [
            toList([new Prop("align-items", "flex-end")]),
            toList([new Prop("align-self", "flex-end")]),
          ];
        } else if (alignment instanceof Left) {
          return [
            toList([new Prop("align-items", "flex-start")]),
            toList([new Prop("align-self", "flex-start")]),
          ];
        } else if (alignment instanceof CenterX) {
          return [
            toList([new Prop("align-items", "center")]),
            toList([new Prop("align-self", "center")]),
          ];
        } else {
          return [
            toList([
              new Child(
                dot($classes.any),
                toList([
                  new Prop("margin-top", "auto"),
                  new Prop("margin-bottom", "auto"),
                ]),
              ),
            ]),
            toList([
              new Prop("margin-top", "auto !important"),
              new Prop("margin-bottom", "auto !important"),
            ]),
          ];
        }
      },
    ),
  ]);
}

/**
 * Base stylesheet classes
 * 
 * @ignore
 */
function base_sheet() {
  return toList([
    new Class(
      "html,body",
      toList([
        new Prop("height", "100%"),
        new Prop("padding", "0"),
        new Prop("margin", "0"),
      ]),
    ),
    new Class(
      (dot($classes.any) + dot($classes.single)) + dot($classes.image_container),
      toList([
        new Prop("display", "block"),
        new Descriptor(
          dot($classes.height_fill),
          toList([
            new Child(
              "img",
              toList([
                new Prop("max-height", "100%"),
                new Prop("object-fit", "cover"),
              ]),
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.width_fill),
          toList([
            new Child(
              "img",
              toList([
                new Prop("max-width", "100%"),
                new Prop("object-fit", "cover"),
              ]),
            ),
          ]),
        ),
      ]),
    ),
    new Class(
      dot($classes.any) + ":focus",
      toList([new Prop("outline", "none")]),
    ),
    new Class(
      dot($classes.root),
      toList([
        new Prop("width", "100%"),
        new Prop("height", "auto"),
        new Prop("min-height", "100%"),
        new Prop("z-index", "0"),
        new Descriptor(
          dot($classes.any) + dot($classes.height_fill),
          toList([
            new Prop("height", "100%"),
            new Child(
              dot($classes.height_fill),
              toList([new Prop("height", "100%")]),
            ),
          ]),
        ),
        new Child(
          dot($classes.in_front),
          toList([
            new Descriptor(
              dot($classes.nearby),
              toList([new Prop("position", "fixed"), new Prop("z-index", "20")]),
            ),
          ]),
        ),
      ]),
    ),
    new Class(
      dot($classes.nearby),
      toList([
        new Prop("position", "relative"),
        new Prop("border", "none"),
        new Prop("display", "flex"),
        new Prop("flex-direction", "row"),
        new Prop("flex-basis", "auto"),
        new Descriptor(dot($classes.single), el_description()),
        new Descriptor(
          dot($classes.above),
          toList([
            new Prop("position", "absolute"),
            new Prop("bottom", "100%"),
            new Prop("left", "0"),
            new Prop("width", "100%"),
            new Prop("z-index", "20"),
            new Prop("margin", "0 !important"),
            new Child(
              dot($classes.height_fill),
              toList([new Prop("height", "auto")]),
            ),
            new Child(
              dot($classes.width_fill),
              toList([new Prop("width", "100%")]),
            ),
            new Prop("pointer-events", "none"),
            new Child("*", toList([new Prop("pointer-events", "auto")])),
          ]),
        ),
        new Descriptor(
          dot($classes.below),
          toList([
            new Prop("position", "absolute"),
            new Prop("bottom", "0"),
            new Prop("left", "0"),
            new Prop("height", "0"),
            new Prop("width", "100%"),
            new Prop("z-index", "20"),
            new Prop("margin", "0 !important"),
            new Prop("pointer-events", "none"),
            new Child("*", toList([new Prop("pointer-events", "auto")])),
            new Child(
              dot($classes.height_fill),
              toList([new Prop("height", "auto")]),
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.on_right),
          toList([
            new Prop("position", "absolute"),
            new Prop("left", "100%"),
            new Prop("top", "0"),
            new Prop("height", "100%"),
            new Prop("margin", "0 !important"),
            new Prop("z-index", "20"),
            new Prop("pointer-events", "none"),
            new Child("*", toList([new Prop("pointer-events", "auto")])),
          ]),
        ),
        new Descriptor(
          dot($classes.on_left),
          toList([
            new Prop("position", "absolute"),
            new Prop("right", "100%"),
            new Prop("top", "0"),
            new Prop("height", "100%"),
            new Prop("margin", "0 !important"),
            new Prop("z-index", "20"),
            new Prop("pointer-events", "none"),
            new Child("*", toList([new Prop("pointer-events", "auto")])),
          ]),
        ),
        new Descriptor(
          dot($classes.in_front),
          toList([
            new Prop("position", "absolute"),
            new Prop("width", "100%"),
            new Prop("height", "100%"),
            new Prop("left", "0"),
            new Prop("top", "0"),
            new Prop("margin", "0 !important"),
            new Prop("pointer-events", "none"),
            new Child("*", toList([new Prop("pointer-events", "auto")])),
          ]),
        ),
        new Descriptor(
          dot($classes.behind),
          toList([
            new Prop("position", "absolute"),
            new Prop("width", "100%"),
            new Prop("height", "100%"),
            new Prop("left", "0"),
            new Prop("top", "0"),
            new Prop("margin", "0 !important"),
            new Prop("z-index", "0"),
            new Prop("pointer-events", "none"),
            new Child("*", toList([new Prop("pointer-events", "auto")])),
          ]),
        ),
      ]),
    ),
    new Class(
      dot($classes.any),
      toList([
        new Prop("position", "relative"),
        new Prop("border", "none"),
        new Prop("flex-shrink", "0"),
        new Prop("display", "flex"),
        new Prop("flex-direction", "row"),
        new Prop("flex-basis", "auto"),
        new Prop("resize", "none"),
        new Prop("font-feature-settings", "inherit"),
        new Prop("box-sizing", "border-box"),
        new Prop("margin", "0"),
        new Prop("padding", "0"),
        new Prop("border-width", "0"),
        new Prop("border-style", "solid"),
        new Prop("font-size", "inherit"),
        new Prop("color", "inherit"),
        new Prop("font-family", "inherit"),
        new Prop("line-height", "1"),
        new Prop("font-weight", "inherit"),
        new Prop("text-decoration", "none"),
        new Prop("font-style", "inherit"),
        new Descriptor(
          dot($classes.wrapped),
          toList([new Prop("flex-wrap", "wrap")]),
        ),
        new Descriptor(
          dot($classes.no_text_selection),
          toList([
            new Prop("-moz-user-select", "none"),
            new Prop("-webkit-user-select", "none"),
            new Prop("-ms-user-select", "none"),
            new Prop("user-select", "none"),
          ]),
        ),
        new Descriptor(
          dot($classes.cursor_pointer),
          toList([new Prop("cursor", "pointer")]),
        ),
        new Descriptor(
          dot($classes.cursor_text),
          toList([new Prop("cursor", "text")]),
        ),
        new Descriptor(
          dot($classes.pass_pointer_events),
          toList([new Prop("pointer-events", "none !important")]),
        ),
        new Descriptor(
          dot($classes.capture_pointer_events),
          toList([new Prop("pointer-events", "auto !important")]),
        ),
        new Descriptor(
          dot($classes.transparent),
          toList([new Prop("opacity", "0")]),
        ),
        new Descriptor(
          dot($classes.opaque_class),
          toList([new Prop("opacity", "1")]),
        ),
        new Descriptor(
          (dot($classes.hover) + dot($classes.transparent)) + ":hover",
          toList([new Prop("opacity", "0")]),
        ),
        new Descriptor(
          (dot($classes.hover) + dot($classes.opaque_class)) + ":hover",
          toList([new Prop("opacity", "1")]),
        ),
        new Descriptor(
          (dot($classes.focus) + dot($classes.transparent)) + ":focus",
          toList([new Prop("opacity", "0")]),
        ),
        new Descriptor(
          (dot($classes.focus) + dot($classes.opaque_class)) + ":focus",
          toList([new Prop("opacity", "1")]),
        ),
        new Descriptor(
          (dot($classes.active) + dot($classes.transparent)) + ":active",
          toList([new Prop("opacity", "0")]),
        ),
        new Descriptor(
          (dot($classes.active) + dot($classes.opaque_class)) + ":active",
          toList([new Prop("opacity", "1")]),
        ),
        new Descriptor(
          dot($classes.transition),
          toList([
            new Prop(
              "transition",
              "transform 160ms, opacity 160ms, filter 160ms, background-color 160ms, color 160ms, font-size 160ms",
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.scrollbars),
          toList([new Prop("overflow", "auto"), new Prop("flex-shrink", "1")]),
        ),
        new Descriptor(
          dot($classes.scrollbars_x),
          toList([
            new Prop("overflow-x", "auto"),
            new Descriptor(
              dot($classes.row),
              toList([new Prop("flex-shrink", "1")]),
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.scrollbars_y),
          toList([
            new Prop("overflow-y", "auto"),
            new Descriptor(
              dot($classes.column),
              toList([new Prop("flex-shrink", "1")]),
            ),
            new Descriptor(
              dot($classes.single),
              toList([new Prop("flex-shrink", "1")]),
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.clip),
          toList([new Prop("overflow", "hidden")]),
        ),
        new Descriptor(
          dot($classes.clip_x),
          toList([new Prop("overflow-x", "hidden")]),
        ),
        new Descriptor(
          dot($classes.clip_y),
          toList([new Prop("overflow-y", "hidden")]),
        ),
        new Descriptor(
          dot($classes.width_content),
          toList([new Prop("width", "auto")]),
        ),
        new Descriptor(
          dot($classes.border_none),
          toList([new Prop("border-width", "0")]),
        ),
        new Descriptor(
          dot($classes.border_dashed),
          toList([new Prop("border-style", "dashed")]),
        ),
        new Descriptor(
          dot($classes.border_dotted),
          toList([new Prop("border-style", "dotted")]),
        ),
        new Descriptor(
          dot($classes.border_solid),
          toList([new Prop("border-style", "solid")]),
        ),
        new Descriptor(
          dot($classes.text),
          toList([
            new Prop("white-space", "pre"),
            new Prop("display", "inline-block"),
          ]),
        ),
        new Descriptor(
          dot($classes.input_text),
          toList([
            new Prop("line-height", "1.05"),
            new Prop("background", "transparent"),
            new Prop("text-align", "inherit"),
          ]),
        ),
        new Descriptor(dot($classes.single), el_description()),
        new Descriptor(
          dot($classes.row),
          toList([
            new Prop("display", "flex"),
            new Prop("flex-direction", "row"),
            new Child(
              dot($classes.any),
              toList([
                new Prop("flex-basis", "0%"),
                new Descriptor(
                  dot($classes.width_exact),
                  toList([new Prop("flex-basis", "auto")]),
                ),
                new Descriptor(
                  dot($classes.link),
                  toList([new Prop("flex-basis", "auto")]),
                ),
              ]),
            ),
            new Child(
              dot($classes.height_fill),
              toList([new Prop("align-self", "stretch !important")]),
            ),
            new Child(
              dot($classes.height_fill_portion),
              toList([new Prop("align-self", "stretch !important")]),
            ),
            new Child(
              dot($classes.width_fill),
              toList([new Prop("flex-grow", "100000")]),
            ),
            new Child(
              dot($classes.container),
              toList([
                new Prop("flex-grow", "0"),
                new Prop("flex-basis", "auto"),
                new Prop("align-self", "stretch"),
              ]),
            ),
            new Child(
              "u:first-of-type." + $classes.align_container_right,
              toList([new Prop("flex-grow", "1")]),
            ),
            new Child(
              "s:first-of-type." + $classes.align_container_center_x,
              toList([
                new Prop("flex-grow", "1"),
                new Child(
                  dot($classes.align_center_x),
                  toList([new Prop("margin-left", "auto !important")]),
                ),
              ]),
            ),
            new Child(
              "s:last-of-type." + $classes.align_container_center_x,
              toList([
                new Prop("flex-grow", "1"),
                new Child(
                  dot($classes.align_center_x),
                  toList([new Prop("margin-right", "auto !important")]),
                ),
              ]),
            ),
            new Child(
              "s:only-of-type." + $classes.align_container_center_x,
              toList([
                new Prop("flex-grow", "1"),
                new Child(
                  dot($classes.align_center_y),
                  toList([
                    new Prop("margin-top", "auto !important"),
                    new Prop("margin-bottom", "auto !important"),
                  ]),
                ),
              ]),
            ),
            new Child(
              ("s:last-of-type." + $classes.align_container_center_x) + " ~ u",
              toList([new Prop("flex-grow", "0")]),
            ),
            new Child(
              (("u:first-of-type." + $classes.align_container_right) + " ~ s.") + $classes.align_container_center_x,
              toList([new Prop("flex-grow", "0")]),
            ),
            describe_alignment(
              (alignment) => {
                if (alignment instanceof Top) {
                  return [
                    toList([new Prop("align-items", "flex-start")]),
                    toList([new Prop("align-self", "flex-start")]),
                  ];
                } else if (alignment instanceof Bottom) {
                  return [
                    toList([new Prop("align-items", "flex-end")]),
                    toList([new Prop("align-self", "flex-end")]),
                  ];
                } else if (alignment instanceof Right) {
                  return [
                    toList([new Prop("justify-content", "flex-end")]),
                    toList([]),
                  ];
                } else if (alignment instanceof Left) {
                  return [
                    toList([new Prop("justify-content", "flex-start")]),
                    toList([]),
                  ];
                } else if (alignment instanceof CenterX) {
                  return [
                    toList([new Prop("justify-content", "center")]),
                    toList([]),
                  ];
                } else {
                  return [
                    toList([new Prop("align-items", "center")]),
                    toList([new Prop("align-self", "center")]),
                  ];
                }
              },
            ),
            new Descriptor(
              dot($classes.space_evenly),
              toList([new Prop("justify-content", "space-between")]),
            ),
            new Descriptor(
              dot($classes.input_label),
              toList([new Prop("align-items", "baseline")]),
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.column),
          toList([
            new Prop("display", "flex"),
            new Prop("flex-direction", "column"),
            new Child(
              dot($classes.any),
              toList([
                new Prop("flex-basis", "0px"),
                new Prop("min-height", "min-content"),
                new Descriptor(
                  dot($classes.height_exact),
                  toList([new Prop("flex-basis", "auto")]),
                ),
              ]),
            ),
            new Child(
              dot($classes.height_fill),
              toList([new Prop("flex-grow", "100000")]),
            ),
            new Child(
              dot($classes.width_fill),
              toList([new Prop("width", "100%")]),
            ),
            new Child(
              dot($classes.width_fill_portion),
              toList([new Prop("width", "100%")]),
            ),
            new Child(
              dot($classes.width_content),
              toList([new Prop("align-self", "flex-start")]),
            ),
            new Child(
              "u:first-of-type." + $classes.align_container_bottom,
              toList([new Prop("flex-grow", "1")]),
            ),
            new Child(
              "s:first-of-type." + $classes.align_container_center_y,
              toList([
                new Prop("flex-grow", "1"),
                new Child(
                  dot($classes.align_center_y),
                  toList([
                    new Prop("margin-top", "auto !important"),
                    new Prop("margin-bottom", "0 !important"),
                  ]),
                ),
              ]),
            ),
            new Child(
              "s:last-of-type." + $classes.align_container_center_y,
              toList([
                new Prop("flex-grow", "1"),
                new Child(
                  dot($classes.align_center_y),
                  toList([
                    new Prop("margin-bottom", "auto !important"),
                    new Prop("margin-top", "0 !important"),
                  ]),
                ),
              ]),
            ),
            new Child(
              "s:only-of-type." + $classes.align_container_center_y,
              toList([
                new Prop("flex-grow", "1"),
                new Child(
                  dot($classes.align_center_y),
                  toList([
                    new Prop("margin-top", "auto !important"),
                    new Prop("margin-bottom", "auto !important"),
                  ]),
                ),
              ]),
            ),
            new Child(
              ("s:last-of-type." + $classes.align_container_center_y) + " ~ u",
              toList([new Prop("flex-grow", "0")]),
            ),
            new Child(
              (("u:first-of-type." + $classes.align_container_bottom) + " ~ s.") + $classes.align_container_center_y,
              toList([new Prop("flex-grow", "0")]),
            ),
            describe_alignment(
              (alignment) => {
                if (alignment instanceof Top) {
                  return [
                    toList([new Prop("justify-content", "flex-start")]),
                    toList([new Prop("margin-bottom", "auto")]),
                  ];
                } else if (alignment instanceof Bottom) {
                  return [
                    toList([new Prop("justify-content", "flex-end")]),
                    toList([new Prop("margin-top", "auto")]),
                  ];
                } else if (alignment instanceof Right) {
                  return [
                    toList([new Prop("align-items", "flex-end")]),
                    toList([new Prop("align-self", "flex-end")]),
                  ];
                } else if (alignment instanceof Left) {
                  return [
                    toList([new Prop("align-items", "flex-start")]),
                    toList([new Prop("align-self", "flex-start")]),
                  ];
                } else if (alignment instanceof CenterX) {
                  return [
                    toList([new Prop("align-items", "center")]),
                    toList([new Prop("align-self", "center")]),
                  ];
                } else {
                  return [
                    toList([new Prop("justify-content", "center")]),
                    toList([]),
                  ];
                }
              },
            ),
            new Child(
              dot($classes.container),
              toList([
                new Prop("flex-grow", "0"),
                new Prop("flex-basis", "auto"),
                new Prop("width", "100%"),
                new Prop("align-self", "stretch !important"),
              ]),
            ),
            new Descriptor(
              dot($classes.space_evenly),
              toList([new Prop("justify-content", "space-between")]),
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.grid),
          toList([
            new Prop("display", "-ms-grid"),
            new Child(
              ".gp",
              toList([
                new Child(
                  dot($classes.any),
                  toList([new Prop("width", "100%")]),
                ),
              ]),
            ),
            new Supports(["display", "grid"], toList([["display", "grid"]])),
            grid_alignments(
              (alignment) => {
                if (alignment instanceof Top) {
                  return toList([new Prop("justify-content", "flex-start")]);
                } else if (alignment instanceof Bottom) {
                  return toList([new Prop("justify-content", "flex-end")]);
                } else if (alignment instanceof Right) {
                  return toList([new Prop("align-items", "flex-end")]);
                } else if (alignment instanceof Left) {
                  return toList([new Prop("align-items", "flex-start")]);
                } else if (alignment instanceof CenterX) {
                  return toList([new Prop("align-items", "center")]);
                } else {
                  return toList([new Prop("justify-content", "center")]);
                }
              },
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.page),
          toList([
            new Prop("display", "block"),
            new Child(
              dot($classes.any) + ":first-child",
              toList([new Prop("margin", "0 !important")]),
            ),
            new Child(
              ((dot($classes.any) + self_name(new Self(new Left()))) + ":first-child + .") + $classes.any,
              toList([new Prop("margin", "0 !important")]),
            ),
            new Child(
              ((dot($classes.any) + self_name(new Self(new Right()))) + ":first-child + .") + $classes.any,
              toList([new Prop("margin", "0 !important")]),
            ),
            describe_alignment(
              (alignment) => {
                if (alignment instanceof Top) {
                  return [toList([]), toList([])];
                } else if (alignment instanceof Bottom) {
                  return [toList([]), toList([])];
                } else if (alignment instanceof Right) {
                  return [
                    toList([]),
                    toList([
                      new Prop("float", "right"),
                      new Descriptor(
                        "::after",
                        toList([
                          new Prop("content", "\"\""),
                          new Prop("display", "table"),
                          new Prop("clear", "both"),
                        ]),
                      ),
                    ]),
                  ];
                } else if (alignment instanceof Left) {
                  return [
                    toList([]),
                    toList([
                      new Prop("float", "left"),
                      new Descriptor(
                        "::after",
                        toList([
                          new Prop("content", "\"\""),
                          new Prop("display", "table"),
                          new Prop("clear", "both"),
                        ]),
                      ),
                    ]),
                  ];
                } else if (alignment instanceof CenterX) {
                  return [toList([]), toList([])];
                } else {
                  return [toList([]), toList([])];
                }
              },
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.input_multiline),
          toList([
            new Prop("white-space", "pre-wrap !important"),
            new Prop("height", "100%"),
            new Prop("width", "100%"),
            new Prop("background-color", "transparent"),
          ]),
        ),
        new Descriptor(
          dot($classes.input_multiline_wrapper),
          toList([
            new Descriptor(
              dot($classes.single),
              toList([new Prop("flex-basis", "auto")]),
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.input_multiline_parent),
          toList([
            new Prop("white-space", "pre-wrap !important"),
            new Prop("cursor", "text"),
            new Child(
              dot($classes.input_multiline_filler),
              toList([
                new Prop("white-space", "pre-wrap !important"),
                new Prop("color", "transparent"),
              ]),
            ),
          ]),
        ),
        new Descriptor(
          dot($classes.paragraph),
          toList([
            new Prop("display", "block"),
            new Prop("white-space", "normal"),
            new Prop("overflow-wrap", "break-word"),
            new Descriptor(
              dot($classes.has_behind),
              toList([
                new Prop("z-index", "0"),
                new Child(
                  dot($classes.behind),
                  toList([new Prop("z-index", "-1")]),
                ),
              ]),
            ),
            new AllChildren(
              dot($classes.text),
              toList([
                new Prop("display", "inline"),
                new Prop("white-space", "normal"),
              ]),
            ),
            new AllChildren(
              dot($classes.paragraph),
              toList([
                new Prop("display", "inline"),
                new Descriptor("::after", toList([new Prop("content", "none")])),
                new Descriptor(
                  "::before",
                  toList([new Prop("content", "none")]),
                ),
              ]),
            ),
            new AllChildren(
              dot($classes.single),
              toList([
                new Prop("display", "inline"),
                new Prop("white-space", "normal"),
                new Descriptor(
                  dot($classes.width_exact),
                  toList([new Prop("display", "inline-block")]),
                ),
                new Descriptor(
                  dot($classes.in_front),
                  toList([new Prop("display", "flex")]),
                ),
                new Descriptor(
                  dot($classes.behind),
                  toList([new Prop("display", "flex")]),
                ),
                new Descriptor(
                  dot($classes.above),
                  toList([new Prop("display", "flex")]),
                ),
                new Descriptor(
                  dot($classes.below),
                  toList([new Prop("display", "flex")]),
                ),
                new Descriptor(
                  dot($classes.on_right),
                  toList([new Prop("display", "flex")]),
                ),
                new Descriptor(
                  dot($classes.on_left),
                  toList([new Prop("display", "flex")]),
                ),
                new Child(
                  dot($classes.text),
                  toList([
                    new Prop("display", "inline"),
                    new Prop("white-space", "normal"),
                  ]),
                ),
              ]),
            ),
            new Child(
              dot($classes.row),
              toList([new Prop("display", "inline")]),
            ),
            new Child(
              dot($classes.column),
              toList([new Prop("display", "inline-flex")]),
            ),
            new Child(
              dot($classes.grid),
              toList([new Prop("display", "inline-grid")]),
            ),
            describe_alignment(
              (alignment) => {
                if (alignment instanceof Top) {
                  return [toList([]), toList([])];
                } else if (alignment instanceof Bottom) {
                  return [toList([]), toList([])];
                } else if (alignment instanceof Right) {
                  return [toList([]), toList([new Prop("float", "right")])];
                } else if (alignment instanceof Left) {
                  return [toList([]), toList([new Prop("float", "left")])];
                } else if (alignment instanceof CenterX) {
                  return [toList([]), toList([])];
                } else {
                  return [toList([]), toList([])];
                }
              },
            ),
          ]),
        ),
        new Descriptor(".hidden", toList([new Prop("display", "none")])),
        new Descriptor(
          dot($classes.text_thin),
          toList([new Prop("font-weight", "100")]),
        ),
        new Descriptor(
          dot($classes.text_extra_light),
          toList([new Prop("font-weight", "200")]),
        ),
        new Descriptor(
          dot($classes.text_light),
          toList([new Prop("font-weight", "300")]),
        ),
        new Descriptor(
          dot($classes.text_normal_weight),
          toList([new Prop("font-weight", "400")]),
        ),
        new Descriptor(
          dot($classes.text_medium),
          toList([new Prop("font-weight", "500")]),
        ),
        new Descriptor(
          dot($classes.text_semi_bold),
          toList([new Prop("font-weight", "600")]),
        ),
        new Descriptor(
          dot($classes.bold),
          toList([new Prop("font-weight", "700")]),
        ),
        new Descriptor(
          dot($classes.text_extra_bold),
          toList([new Prop("font-weight", "800")]),
        ),
        new Descriptor(
          dot($classes.text_heavy),
          toList([new Prop("font-weight", "900")]),
        ),
        new Descriptor(
          dot($classes.italic),
          toList([new Prop("font-style", "italic")]),
        ),
        new Descriptor(
          dot($classes.strike),
          toList([new Prop("text-decoration", "line-through")]),
        ),
        new Descriptor(
          dot($classes.underline),
          toList([
            new Prop("text-decoration", "underline"),
            new Prop("text-decoration-skip-ink", "auto"),
            new Prop("text-decoration-skip", "ink"),
          ]),
        ),
        new Descriptor(
          dot($classes.underline) + dot($classes.strike),
          toList([
            new Prop("text-decoration", "line-through underline"),
            new Prop("text-decoration-skip-ink", "auto"),
            new Prop("text-decoration-skip", "ink"),
          ]),
        ),
        new Descriptor(
          dot($classes.text_unitalicized),
          toList([new Prop("font-style", "normal")]),
        ),
        new Descriptor(
          dot($classes.text_justify),
          toList([new Prop("text-align", "justify")]),
        ),
        new Descriptor(
          dot($classes.text_justify_all),
          toList([new Prop("text-align", "justify-all")]),
        ),
        new Descriptor(
          dot($classes.text_center),
          toList([new Prop("text-align", "center")]),
        ),
        new Descriptor(
          dot($classes.text_right),
          toList([new Prop("text-align", "right")]),
        ),
        new Descriptor(
          dot($classes.text_left),
          toList([new Prop("text-align", "left")]),
        ),
        new Descriptor(
          ".modal",
          toList([
            new Prop("position", "fixed"),
            new Prop("left", "0"),
            new Prop("top", "0"),
            new Prop("width", "100%"),
            new Prop("height", "100%"),
            new Prop("pointer-events", "none"),
          ]),
        ),
      ]),
    ),
  ]);
}

/**
 * Thumb reset styles
 * 
 * @ignore
 */
function thumb_reset() {
  return render_compact(
    toList([
      new Class(
        "input[type=\"range\"]::-webkit-slider-thumb",
        toList([
          new Prop("-webkit-appearance", "none"),
          new Prop("appearance", "none"),
        ]),
      ),
      new Class(
        "input[type=\"range\"]::-moz-range-thumb",
        toList([
          new Prop("-webkit-appearance", "none"),
          new Prop("appearance", "none"),
        ]),
      ),
      new Class(
        "input[type=\"range\"]::-ms-thumb",
        toList([
          new Prop("-webkit-appearance", "none"),
          new Prop("appearance", "none"),
        ]),
      ),
    ]),
  );
}

/**
 * Track reset styles
 * 
 * @ignore
 */
function track_reset() {
  return render_compact(
    toList([
      new Class(
        "input[type=\"range\"]::-webkit-slider-track",
        toList([
          new Prop("-webkit-appearance", "none"),
          new Prop("appearance", "none"),
          new Prop("cursor", "pointer"),
        ]),
      ),
      new Class(
        "input[type=\"range\"]::-moz-range-track",
        toList([
          new Prop("-webkit-appearance", "none"),
          new Prop("appearance", "none"),
          new Prop("cursor", "pointer"),
        ]),
      ),
      new Class(
        "input[type=\"range\"]::-ms-track",
        toList([
          new Prop("-webkit-appearance", "none"),
          new Prop("appearance", "none"),
          new Prop("cursor", "pointer"),
        ]),
      ),
    ]),
  );
}

/**
 * Slider reset styles
 * 
 * @ignore
 */
function slider_reset() {
  return render_compact(
    toList([
      new Class(
        "input[type=\"range\"]",
        toList([
          new Prop("-webkit-appearance", "none"),
          new Prop("appearance", "none"),
          new Prop("background", "transparent"),
        ]),
      ),
    ]),
  );
}

/**
 * Input text reset styles
 * 
 * @ignore
 */
function input_text_reset() {
  return render_compact(
    toList([
      new Class(
        "input::-moz-selection",
        toList([
          new Prop("background-color", "Highlight"),
          new Prop("color", "HighlightText"),
        ]),
      ),
      new Class(
        "textarea::-moz-selection",
        toList([
          new Prop("background-color", "Highlight"),
          new Prop("color", "HighlightText"),
        ]),
      ),
      new Class(
        "input::selection",
        toList([
          new Prop("background-color", "Highlight"),
          new Prop("color", "HighlightText"),
        ]),
      ),
      new Class(
        "textarea::selection",
        toList([
          new Prop("background-color", "Highlight"),
          new Prop("color", "HighlightText"),
        ]),
      ),
      new Class(
        dot($classes.any) + ":focus",
        toList([new Prop("outline", "none")]),
      ),
    ]),
  );
}

/**
 * Overrides and resets for input elements
 * 
 * @ignore
 */
function overrides() {
  return (((viewport_rules() + input_text_reset()) + slider_reset()) + track_reset()) + thumb_reset();
}

/**
 * Generate the complete static stylesheet
 */
export function rules() {
  return overrides() + render_compact(
    $list.append(base_sheet(), common_values()),
  );
}
