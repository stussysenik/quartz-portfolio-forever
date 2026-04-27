import * as $float from "../../../gleam_stdlib/gleam/float.mjs";
import * as $int from "../../../gleam_stdlib/gleam/int.mjs";
import { CustomType as $CustomType } from "../../gleam.mjs";
import * as $classes from "../../lustre/stylish/internal/classes.mjs";
import * as $flag from "../../lustre/stylish/internal/flag.mjs";
import * as $model from "../../lustre/stylish/internal/model.mjs";

export class ShadowConfig extends $CustomType {
  constructor(offset, size, blur, color) {
    super();
    this.offset = offset;
    this.size = size;
    this.blur = blur;
    this.color = color;
  }
}
export const ShadowConfig$ShadowConfig = (offset, size, blur, color) =>
  new ShadowConfig(offset, size, blur, color);
export const ShadowConfig$isShadowConfig = (value) =>
  value instanceof ShadowConfig;
export const ShadowConfig$ShadowConfig$offset = (value) => value.offset;
export const ShadowConfig$ShadowConfig$0 = (value) => value.offset;
export const ShadowConfig$ShadowConfig$size = (value) => value.size;
export const ShadowConfig$ShadowConfig$1 = (value) => value.size;
export const ShadowConfig$ShadowConfig$blur = (value) => value.blur;
export const ShadowConfig$ShadowConfig$2 = (value) => value.blur;
export const ShadowConfig$ShadowConfig$color = (value) => value.color;
export const ShadowConfig$ShadowConfig$3 = (value) => value.color;

export class RoundEachConfig extends $CustomType {
  constructor(top_left, top_right, bottom_left, bottom_right) {
    super();
    this.top_left = top_left;
    this.top_right = top_right;
    this.bottom_left = bottom_left;
    this.bottom_right = bottom_right;
  }
}
export const RoundEachConfig$RoundEachConfig = (top_left, top_right, bottom_left, bottom_right) =>
  new RoundEachConfig(top_left, top_right, bottom_left, bottom_right);
export const RoundEachConfig$isRoundEachConfig = (value) =>
  value instanceof RoundEachConfig;
export const RoundEachConfig$RoundEachConfig$top_left = (value) =>
  value.top_left;
export const RoundEachConfig$RoundEachConfig$0 = (value) => value.top_left;
export const RoundEachConfig$RoundEachConfig$top_right = (value) =>
  value.top_right;
export const RoundEachConfig$RoundEachConfig$1 = (value) => value.top_right;
export const RoundEachConfig$RoundEachConfig$bottom_left = (value) =>
  value.bottom_left;
export const RoundEachConfig$RoundEachConfig$2 = (value) => value.bottom_left;
export const RoundEachConfig$RoundEachConfig$bottom_right = (value) =>
  value.bottom_right;
export const RoundEachConfig$RoundEachConfig$3 = (value) => value.bottom_right;

export class WidthEachConfig extends $CustomType {
  constructor(top, right, bottom, left) {
    super();
    this.top = top;
    this.right = right;
    this.bottom = bottom;
    this.left = left;
  }
}
export const WidthEachConfig$WidthEachConfig = (top, right, bottom, left) =>
  new WidthEachConfig(top, right, bottom, left);
export const WidthEachConfig$isWidthEachConfig = (value) =>
  value instanceof WidthEachConfig;
export const WidthEachConfig$WidthEachConfig$top = (value) => value.top;
export const WidthEachConfig$WidthEachConfig$0 = (value) => value.top;
export const WidthEachConfig$WidthEachConfig$right = (value) => value.right;
export const WidthEachConfig$WidthEachConfig$1 = (value) => value.right;
export const WidthEachConfig$WidthEachConfig$bottom = (value) => value.bottom;
export const WidthEachConfig$WidthEachConfig$2 = (value) => value.bottom;
export const WidthEachConfig$WidthEachConfig$left = (value) => value.left;
export const WidthEachConfig$WidthEachConfig$3 = (value) => value.left;

/**
 * Solid border line.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.width(2), border.solid], el.text("Solid border"))
 * ```
 */
export const solid = /* @__PURE__ */ new $model.Class(
  $flag.border_style,
  $classes.border_solid,
);

/**
 * Dashed border line.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.width(2), border.dashed], el.text("Dashed border"))
 * ```
 */
export const dashed = /* @__PURE__ */ new $model.Class(
  $flag.border_style,
  $classes.border_dashed,
);

/**
 * Dotted border line.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.width(2), border.dotted], el.text("Dotted border"))
 * ```
 */
export const dotted = /* @__PURE__ */ new $model.Class(
  $flag.border_style,
  $classes.border_dotted,
);

/**
 * Set the border color.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.color(el.rgb(0.0, 0.0, 0.0))], el.text("Black border"))
 * ```
 */
export function color(border_color) {
  return new $model.StyleClass(
    $flag.border_color,
    new $model.Colored(
      "bc-" + $model.format_color_class(border_color),
      "border-color",
      border_color,
    ),
  );
}

/**
 * Set border width on all sides.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.width(2)], el.text("2px border all around"))
 * ```
 */
export function width(size) {
  return new $model.StyleClass(
    $flag.border_style,
    new $model.BorderWidth("b-" + $int.to_string(size), size, size, size, size),
  );
}

/**
 * Set horizontal and vertical border widths.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.width_xy(2, 4)], el.text("2px horizontal, 4px vertical"))
 * ```
 */
export function width_xy(x, y) {
  return new $model.StyleClass(
    $flag.border_style,
    new $model.BorderWidth(
      (("b-" + $int.to_string(x)) + "-") + $int.to_string(y),
      y,
      x,
      y,
      x,
    ),
  );
}

/**
 * Set border width on each side independently.
 *
 * ## Example
 *
 * ```gleam
 * el.el([
 *   border.width_each(WidthEachConfig(
 *     top: 1,
 *     right: 2,
 *     bottom: 3,
 *     left: 4,
 *   ))
 * ], el.text("Custom borders"))
 * ```
 */
export function width_each(config) {
  let $ = (config.top === config.bottom) && (config.left === config.right);
  let $1 = config.top === config.right;
  if ($) {
    if ($1) {
      return width(config.top);
    } else {
      return width_xy(config.left, config.top);
    }
  } else {
    return new $model.StyleClass(
      $flag.border_style,
      new $model.BorderWidth(
        (((((("b-" + $int.to_string(config.top)) + "-") + $int.to_string(
          config.right,
        )) + "-") + $int.to_string(config.bottom)) + "-") + $int.to_string(
          config.left,
        ),
        config.top,
        config.right,
        config.bottom,
        config.left,
      ),
    );
  }
}

/**
 * Round all corners equally.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.rounded(8)], el.text("Rounded corners"))
 * ```
 */
export function rounded(radius) {
  return new $model.StyleClass(
    $flag.border_round,
    new $model.Single(
      "br-" + $int.to_string(radius),
      "border-radius",
      $int.to_string(radius) + "px",
    ),
  );
}

/**
 * Round each corner independently.
 *
 * ## Example
 *
 * ```gleam
 * el.el([
 *   border.round_each(RoundEachConfig(
 *     top_left: 0,
 *     top_right: 8,
 *     bottom_left: 8,
 *     bottom_right: 0,
 *   ))
 * ], el.text("Custom rounded corners"))
 * ```
 */
export function round_each(config) {
  return new $model.StyleClass(
    $flag.border_round,
    new $model.Single(
      (((((("br-" + $int.to_string(config.top_left)) + "-") + $int.to_string(
        config.top_right,
      )) + "-") + $int.to_string(config.bottom_left)) + "-") + $int.to_string(
        config.bottom_right,
      ),
      "border-radius",
      (((((($int.to_string(config.top_left) + "px ") + $int.to_string(
        config.top_right,
      )) + "px ") + $int.to_string(config.bottom_right)) + "px ") + $int.to_string(
        config.bottom_left,
      )) + "px",
    ),
  );
}

/**
 * Add a drop shadow to the element.
 *
 * ## Example
 *
 * ```gleam
 * el.el([
 *   border.shadow(ShadowConfig(
 *     offset: #(2.0, 2.0),
 *     size: 0.0,
 *     blur: 4.0,
 *     color: el.rgba(0.0, 0.0, 0.0, 0.3),
 *   ))
 * ], el.text("Drop shadow"))
 * ```
 */
export function shadow(config) {
  let $ = config.offset;
  let offset_x;
  let offset_y;
  offset_x = $[0];
  offset_y = $[1];
  let shade = new $model.Shadow(
    config.color,
    [$float.round(offset_x), $float.round(offset_y)],
    $float.round(config.blur),
    $float.round(config.size),
  );
  return new $model.StyleClass(
    $flag.shadows,
    new $model.Single(
      $model.box_shadow_class(shade),
      "box-shadow",
      $model.format_box_shadow(shade),
    ),
  );
}

/**
 * A glowing effect around the element.
 *
 * This is a convenience function that creates a shadow with no offset.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.glow(el.rgb(0.0, 0.5, 1.0), 4.0)], el.text("Glowing!"))
 * ```
 */
export function glow(glow_color, size) {
  return shadow(new ShadowConfig([0.0, 0.0], size, size * 2.0, glow_color));
}

/**
 * Add an inner shadow to the element.
 *
 * Inner shadows are currently rendered as regular shadows.
 * Full inset shadow support may be added in a future version.
 *
 * ## Example
 *
 * ```gleam
 * el.el([
 *   border.inner_shadow(ShadowConfig(
 *     offset: #(0.0, 2.0),
 *     size: 0.0,
 *     blur: 4.0,
 *     color: el.rgba(0.0, 0.0, 0.0, 0.2),
 *   ))
 * ], el.text("Inset shadow"))
 * ```
 */
export function inner_shadow(config) {
  let $ = config.offset;
  let offset_x;
  let offset_y;
  offset_x = $[0];
  offset_y = $[1];
  let shade = new $model.Shadow(
    config.color,
    [$float.round(offset_x), $float.round(offset_y)],
    $float.round(config.blur),
    $float.round(config.size),
  );
  return new $model.StyleClass(
    $flag.shadows,
    new $model.Single(
      $model.box_shadow_class(shade),
      "box-shadow",
      $model.format_box_shadow(shade),
    ),
  );
}

/**
 * An inner glowing effect.
 *
 * ## Example
 *
 * ```gleam
 * el.el([border.inner_glow(el.rgb(1.0, 1.0, 1.0), 2.0)], el.text("Inner glow"))
 * ```
 */
export function inner_glow(glow_color, size) {
  return inner_shadow(
    new ShadowConfig([0.0, 0.0], size, size * 2.0, glow_color),
  );
}
