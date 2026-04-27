import * as $float from "../../../gleam_stdlib/gleam/float.mjs";
import * as $list from "../../../gleam_stdlib/gleam/list.mjs";
import * as $string from "../../../gleam_stdlib/gleam/string.mjs";
import * as $attribute from "../../../lustre/lustre/attribute.mjs";
import { Empty as $Empty, CustomType as $CustomType } from "../../gleam.mjs";
import * as $flag from "../../lustre/stylish/internal/flag.mjs";
import * as $model from "../../lustre/stylish/internal/model.mjs";

export class GradientConfig extends $CustomType {
  constructor(angle, steps) {
    super();
    this.angle = angle;
    this.steps = steps;
  }
}
export const GradientConfig$GradientConfig = (angle, steps) =>
  new GradientConfig(angle, steps);
export const GradientConfig$isGradientConfig = (value) =>
  value instanceof GradientConfig;
export const GradientConfig$GradientConfig$angle = (value) => value.angle;
export const GradientConfig$GradientConfig$0 = (value) => value.angle;
export const GradientConfig$GradientConfig$steps = (value) => value.steps;
export const GradientConfig$GradientConfig$1 = (value) => value.steps;

/**
 * Set the background color.
 *
 * ## Example
 *
 * ```gleam
 * el.el([background.color(el.rgb(1.0, 1.0, 0.9))], el.text("Yellow background"))
 * ```
 */
export function color(bg_color) {
  return new $model.StyleClass(
    $flag.bg_color,
    new $model.Colored(
      "bg-" + $model.format_color_class(bg_color),
      "background-color",
      bg_color,
    ),
  );
}

/**
 * Create a linear gradient background.
 *
 * The angle is in radians where 0 is up and pi (~3.14159) is down.
 * Colors will be evenly spaced across the gradient.
 *
 * ## Example
 *
 * ```gleam
 * el.el([
 *   background.gradient(GradientConfig(
 *     angle: 0.0,  // Vertical gradient going up
 *     steps: [
 *       el.rgb(0.0, 0.5, 1.0),  // Blue at bottom
 *       el.rgb(1.0, 1.0, 1.0),  // White at top
 *     ]
 *   ))
 * ], el.text("Gradient background"))
 * ```
 */
export function gradient(config) {
  let $ = config.steps;
  if ($ instanceof $Empty) {
    return new $model.NoAttribute();
  } else {
    let $1 = $.tail;
    if ($1 instanceof $Empty) {
      let single_color = $.head;
      return color(single_color);
    } else {
      let _block;
      let _pipe = config.steps;
      let _pipe$1 = $list.map(_pipe, $model.format_color_class);
      _block = $string.join(_pipe$1, "-");
      let color_classes = _block;
      let _block$1;
      let _pipe$2 = config.steps;
      let _pipe$3 = $list.map(_pipe$2, $model.format_color);
      _block$1 = $string.join(_pipe$3, ", ");
      let color_values = _block$1;
      let class_name = (("bg-grad-" + $model.float_class(config.angle)) + "-") + color_classes;
      let css_value = ((("linear-gradient(" + $float.to_string(config.angle)) + "rad, ") + color_values) + ")";
      return new $model.StyleClass(
        $flag.bg_gradient,
        new $model.Single(class_name, "background-image", css_value),
      );
    }
  }
}

/**
 * A background image that covers the element, maintaining aspect ratio.
 *
 * The image is centered and scaled to cover the entire element,
 * cropping any overflow.
 *
 * ## Example
 *
 * ```gleam
 * el.el([
 *   background.image("/images/hero.jpg"),
 *   el.width(el.fill()),
 *   el.height(el.px(400)),
 * ], el.none())
 * ```
 */
export function image(src) {
  return new $model.Attr(
    $attribute.style(
      "background",
      ("url(\"" + src) + "\") center / cover no-repeat",
    ),
  );
}

/**
 * A background image that fits within the element, maintaining aspect ratio.
 *
 * The image is centered and scaled to fit completely within the element
 * without cropping.
 *
 * ## Example
 *
 * ```gleam
 * el.el([background.uncropped("/images/logo.png")], el.none())
 * ```
 */
export function uncropped(src) {
  return new $model.Attr(
    $attribute.style(
      "background",
      ("url(\"" + src) + "\") center / contain no-repeat",
    ),
  );
}

/**
 * A tiled background image (repeats in both x and y directions).
 *
 * ## Example
 *
 * ```gleam
 * el.el([background.tiled("/images/pattern.png")], el.text("Tiled pattern"))
 * ```
 */
export function tiled(src) {
  return new $model.Attr(
    $attribute.style("background", ("url(\"" + src) + "\") repeat"),
  );
}

/**
 * A background image that tiles horizontally.
 *
 * ## Example
 *
 * ```gleam
 * el.el([background.tiled_x("/images/stripe.png")], el.text("Horizontal tiles"))
 * ```
 */
export function tiled_x(src) {
  return new $model.Attr(
    $attribute.style("background", ("url(\"" + src) + "\") repeat-x"),
  );
}

/**
 * A background image that tiles vertically.
 *
 * ## Example
 *
 * ```gleam
 * el.el([background.tiled_y("/images/stripe.png")], el.text("Vertical tiles"))
 * ```
 */
export function tiled_y(src) {
  return new $model.Attr(
    $attribute.style("background", ("url(\"" + src) + "\") repeat-y"),
  );
}
