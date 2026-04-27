import * as $classes from "../../lustre/stylish/internal/classes.mjs";
import * as $flag from "../../lustre/stylish/internal/flag.mjs";
import * as $model from "../../lustre/stylish/internal/model.mjs";

/**
 * Generic serif font family.
 */
export const serif = /* @__PURE__ */ new $model.Serif();

/**
 * Generic sans-serif font family.
 */
export const sans_serif = /* @__PURE__ */ new $model.SansSerif();

/**
 * Generic monospace font family.
 */
export const monospace = /* @__PURE__ */ new $model.Monospace();

/**
 * Align text to the left.
 */
export const align_left = /* @__PURE__ */ new $model.Class(
  $flag.font_alignment,
  $classes.text_left,
);

/**
 * Align text to the right.
 */
export const align_right = /* @__PURE__ */ new $model.Class(
  $flag.font_alignment,
  $classes.text_right,
);

/**
 * Center text horizontally.
 */
export const center = /* @__PURE__ */ new $model.Class(
  $flag.font_alignment,
  $classes.text_center,
);

/**
 * Justify text to both edges.
 */
export const justify = /* @__PURE__ */ new $model.Class(
  $flag.font_alignment,
  $classes.text_justify,
);

/**
 * Underline text.
 */
export const underline = /* @__PURE__ */ new $model.Class(
  $flag.none,
  $classes.underline,
);

/**
 * Strike through text.
 */
export const strike = /* @__PURE__ */ new $model.Class(
  $flag.none,
  $classes.strike,
);

/**
 * Italic text.
 */
export const italic = /* @__PURE__ */ new $model.Class(
  $flag.none,
  $classes.italic,
);

/**
 * Remove italic styling (useful for overriding inherited italic).
 */
export const unitalicized = /* @__PURE__ */ new $model.Class(
  $flag.none,
  $classes.text_unitalicized,
);

/**
 * Font weight 900 (heaviest).
 */
export const heavy = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.text_heavy,
);

/**
 * Font weight 800.
 */
export const extra_bold = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.text_extra_bold,
);

/**
 * Font weight 700.
 */
export const bold = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.bold,
);

/**
 * Font weight 600.
 */
export const semi_bold = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.text_semi_bold,
);

/**
 * Font weight 500.
 */
export const medium = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.text_medium,
);

/**
 * Font weight 400 (normal/regular).
 */
export const regular = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.text_normal_weight,
);

/**
 * Font weight 300.
 */
export const light = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.text_light,
);

/**
 * Font weight 200.
 */
export const extra_light = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.text_extra_light,
);

/**
 * Font weight 100 (lightest).
 */
export const hairline = /* @__PURE__ */ new $model.Class(
  $flag.font_weight,
  $classes.text_thin,
);

/**
 * Set the text color.
 *
 * This is inherited by child elements.
 *
 * ## Example
 *
 * ```gleam
 * el.el([font.color(el.rgb(1.0, 0.0, 0.0))], el.text("Red text"))
 * ```
 */
export function color(font_color) {
  return new $model.StyleClass(
    $flag.font_color,
    new $model.Colored(
      "fc-" + $model.format_color_class(font_color),
      "color",
      font_color,
    ),
  );
}

/**
 * Set the font size in pixels.
 *
 * This is inherited by child elements.
 *
 * ## Example
 *
 * ```gleam
 * el.el([font.size(24)], el.text("Large text"))
 * ```
 */
export function size(size) {
  return new $model.StyleClass($flag.font_size, new $model.FontSize(size));
}

/**
 * Set the font family stack.
 *
 * This is inherited by child elements. Fonts are tried in order until
 * one is available on the user's system.
 *
 * ## Example
 *
 * ```gleam
 * el.el([
 *   font.family([
 *     font.typeface("Helvetica Neue"),
 *     font.typeface("Helvetica"),
 *     font.sans_serif,
 *   ])
 * ], el.text("Clean text"))
 * ```
 */
export function family(families) {
  let class_name = "ff-" + $model.render_font_class_name(families);
  return new $model.StyleClass(
    $flag.font_family,
    new $model.FontFamily(class_name, families),
  );
}

/**
 * A specific typeface by name.
 *
 * ## Example
 *
 * ```gleam
 * font.typeface("Open Sans")
 * ```
 */
export function typeface(name) {
  return new $model.Typeface(name);
}

/**
 * Set spacing between letters.
 *
 * ## Example
 *
 * ```gleam
 * el.el([font.letter_spacing(2.0)], el.text("S p a c e d"))
 * ```
 */
export function letter_spacing(offset) {
  return new $model.StyleClass(
    $flag.letter_spacing,
    new $model.Single(
      "ls-" + $model.float_class(offset),
      "letter-spacing",
      $model.float_class(offset) + "px",
    ),
  );
}

/**
 * Set spacing between words.
 *
 * ## Example
 *
 * ```gleam
 * el.el([font.word_spacing(10.0)], el.text("Wide words"))
 * ```
 */
export function word_spacing(offset) {
  return new $model.StyleClass(
    $flag.word_spacing,
    new $model.Single(
      "ws-" + $model.float_class(offset),
      "word-spacing",
      $model.float_class(offset) + "px",
    ),
  );
}
