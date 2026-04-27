import * as $float from "../../gleam_stdlib/gleam/float.mjs";
import * as $int from "../../gleam_stdlib/gleam/int.mjs";
import * as $list from "../../gleam_stdlib/gleam/list.mjs";
import * as $attribute from "../../lustre/lustre/attribute.mjs";
import * as $element from "../../lustre/lustre/element.mjs";
import {
  toList,
  Empty as $Empty,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "../gleam.mjs";
import * as $classes from "../lustre/stylish/internal/classes.mjs";
import * as $flag from "../lustre/stylish/internal/flag.mjs";
import * as $model from "../lustre/stylish/internal/model.mjs";

export class LinkConfig extends $CustomType {
  constructor(url, label) {
    super();
    this.url = url;
    this.label = label;
  }
}
export const LinkConfig$LinkConfig = (url, label) => new LinkConfig(url, label);
export const LinkConfig$isLinkConfig = (value) => value instanceof LinkConfig;
export const LinkConfig$LinkConfig$url = (value) => value.url;
export const LinkConfig$LinkConfig$0 = (value) => value.url;
export const LinkConfig$LinkConfig$label = (value) => value.label;
export const LinkConfig$LinkConfig$1 = (value) => value.label;

export class ImageConfig extends $CustomType {
  constructor(src, description) {
    super();
    this.src = src;
    this.description = description;
  }
}
export const ImageConfig$ImageConfig = (src, description) =>
  new ImageConfig(src, description);
export const ImageConfig$isImageConfig = (value) =>
  value instanceof ImageConfig;
export const ImageConfig$ImageConfig$src = (value) => value.src;
export const ImageConfig$ImageConfig$0 = (value) => value.src;
export const ImageConfig$ImageConfig$description = (value) => value.description;
export const ImageConfig$ImageConfig$1 = (value) => value.description;

/**
 * Disable all hover styles
 */
export class NoHover extends $CustomType {}
export const LayoutOption$NoHover = () => new NoHover();
export const LayoutOption$isNoHover = (value) => value instanceof NoHover;

/**
 * Always enable hover styles (useful for mobile)
 */
export class ForceHover extends $CustomType {}
export const LayoutOption$ForceHover = () => new ForceHover();
export const LayoutOption$isForceHover = (value) => value instanceof ForceHover;

/**
 * Provide custom focus styling
 */
export class FocusStyle extends $CustomType {
  constructor(style) {
    super();
    this.style = style;
  }
}
export const LayoutOption$FocusStyle = (style) => new FocusStyle(style);
export const LayoutOption$isFocusStyle = (value) => value instanceof FocusStyle;
export const LayoutOption$FocusStyle$style = (value) => value.style;
export const LayoutOption$FocusStyle$0 = (value) => value.style;

/**
 * Don't embed the static stylesheet (when using multiple layouts)
 */
export class NoStaticStyleSheet extends $CustomType {}
export const LayoutOption$NoStaticStyleSheet = () => new NoStaticStyleSheet();
export const LayoutOption$isNoStaticStyleSheet = (value) =>
  value instanceof NoStaticStyleSheet;

export class LayoutOptions extends $CustomType {
  constructor(options) {
    super();
    this.options = options;
  }
}
export const LayoutOptions$LayoutOptions = (options) =>
  new LayoutOptions(options);
export const LayoutOptions$isLayoutOptions = (value) =>
  value instanceof LayoutOptions;
export const LayoutOptions$LayoutOptions$options = (value) => value.options;
export const LayoutOptions$LayoutOptions$0 = (value) => value.options;

export class Decoration extends $CustomType {
  constructor(attribute) {
    super();
    this.attribute = attribute;
  }
}
export const Decoration$Decoration = (attribute) => new Decoration(attribute);
export const Decoration$isDecoration = (value) => value instanceof Decoration;
export const Decoration$Decoration$attribute = (value) => value.attribute;
export const Decoration$Decoration$0 = (value) => value.attribute;

export class Phone extends $CustomType {}
export const DeviceClass$Phone = () => new Phone();
export const DeviceClass$isPhone = (value) => value instanceof Phone;

export class Tablet extends $CustomType {}
export const DeviceClass$Tablet = () => new Tablet();
export const DeviceClass$isTablet = (value) => value instanceof Tablet;

export class Desktop extends $CustomType {}
export const DeviceClass$Desktop = () => new Desktop();
export const DeviceClass$isDesktop = (value) => value instanceof Desktop;

export class BigDesktop extends $CustomType {}
export const DeviceClass$BigDesktop = () => new BigDesktop();
export const DeviceClass$isBigDesktop = (value) => value instanceof BigDesktop;

export class Portrait extends $CustomType {}
export const Orientation$Portrait = () => new Portrait();
export const Orientation$isPortrait = (value) => value instanceof Portrait;

export class Landscape extends $CustomType {}
export const Orientation$Landscape = () => new Landscape();
export const Orientation$isLandscape = (value) => value instanceof Landscape;

export class Device extends $CustomType {
  constructor(class$, orientation) {
    super();
    this.class = class$;
    this.orientation = orientation;
  }
}
export const Device$Device = (class$, orientation) =>
  new Device(class$, orientation);
export const Device$isDevice = (value) => value instanceof Device;
export const Device$Device$class = (value) => value.class;
export const Device$Device$0 = (value) => value.class;
export const Device$Device$orientation = (value) => value.orientation;
export const Device$Device$1 = (value) => value.orientation;

/**
 * Show the layout structure
 */
export class Layout extends $CustomType {}
export const ExplainReason$Layout = () => new Layout();
export const ExplainReason$isLayout = (value) => value instanceof Layout;

/**
 * Shrink an element to fit its contents.
 *
 * ## Example
 *
 * ```gleam
 * el([width(shrink)], text("Fits content"))
 * ```
 */
export const shrink = /* @__PURE__ */ new $model.Content();

/**
 * Fill the available space.
 *
 * The available space will be split evenly between elements that have `fill`.
 *
 * ## Example
 *
 * ```gleam
 * el([width(fill)], text("Fills available space"))
 * ```
 */
export const fill = /* @__PURE__ */ new $model.Fill(1);

/**
 * An empty element.
 *
 * ## Example
 *
 * ```gleam
 * el([], none)
 * ```
 */
export const none = /* @__PURE__ */ new $model.Empty();

/**
 * Center an element horizontally within its container.
 *
 * ## Example
 *
 * ```gleam
 * el([center_x], text("Centered"))
 * ```
 */
export const center_x = /* @__PURE__ */ new $model.AlignX(
  /* @__PURE__ */ new $model.CenterX(),
);

/**
 * Center an element vertically within its container.
 *
 * ## Example
 *
 * ```gleam
 * el([center_y], text("Centered"))
 * ```
 */
export const center_y = /* @__PURE__ */ new $model.AlignY(
  /* @__PURE__ */ new $model.CenterY(),
);

/**
 * Align to the left edge.
 */
export const align_left = /* @__PURE__ */ new $model.AlignX(
  /* @__PURE__ */ new $model.Left(),
);

/**
 * Align to the right edge.
 */
export const align_right = /* @__PURE__ */ new $model.AlignX(
  /* @__PURE__ */ new $model.Right(),
);

/**
 * Align to the top edge.
 */
export const align_top = /* @__PURE__ */ new $model.AlignY(
  /* @__PURE__ */ new $model.Top(),
);

/**
 * Align to the bottom edge.
 */
export const align_bottom = /* @__PURE__ */ new $model.AlignY(
  /* @__PURE__ */ new $model.Bottom(),
);

/**
 * Enable scrollbars on both axes when content overflows.
 *
 * ## Example
 *
 * ```gleam
 * el([scrollbars, width(px(200)), height(px(200))], 
 *    text("Very long content that will scroll..."))
 * ```
 */
export const scrollbars = /* @__PURE__ */ new $model.Class(
  $flag.overflow,
  $classes.scrollbars,
);

/**
 * Enable vertical scrollbar when content overflows.
 *
 * ## Example
 *
 * ```gleam
 * el([scrollbar_y, height(px(200))], long_content)
 * ```
 */
export const scrollbar_y = /* @__PURE__ */ new $model.Class(
  $flag.overflow,
  $classes.scrollbars_y,
);

/**
 * Enable horizontal scrollbar when content overflows.
 *
 * ## Example
 *
 * ```gleam
 * el([scrollbar_x, width(px(200))], wide_content)
 * ```
 */
export const scrollbar_x = /* @__PURE__ */ new $model.Class(
  $flag.overflow,
  $classes.scrollbars_x,
);

/**
 * Clip content that overflows on both axes.
 *
 * ## Example
 *
 * ```gleam
 * el([clip, width(px(100)), height(px(100))], large_image)
 * ```
 */
export const clip = /* @__PURE__ */ new $model.Class(
  $flag.overflow,
  $classes.clip,
);

/**
 * Clip content that overflows horizontally.
 *
 * ## Example
 *
 * ```gleam
 * el([clip_x, width(px(100))], wide_content)
 * ```
 */
export const clip_x = /* @__PURE__ */ new $model.Class(
  $flag.overflow,
  $classes.clip_x,
);

/**
 * Clip content that overflows vertically.
 *
 * ## Example
 *
 * ```gleam
 * el([clip_y, height(px(100))], tall_content)
 * ```
 */
export const clip_y = /* @__PURE__ */ new $model.Class(
  $flag.overflow,
  $classes.clip_y,
);

/**
 * Evenly distribute space between child elements.
 *
 * ```gleam
 * row([space_evenly], [child1, child2, child3])
 * ```
 */
export const space_evenly = /* @__PURE__ */ new $model.Class(
  $flag.spacing,
  $classes.space_evenly,
);

/**
 * Set the cursor to a pointer when hovering over this element.
 *
 * ```gleam
 * el([pointer], clickable_content)
 * ```
 */
export const pointer = /* @__PURE__ */ new $model.Class(
  $flag.cursor,
  $classes.cursor_pointer,
);

/**
 * Create a color from red, green, and blue channels.
 *
 * Each channel takes a value between 0.0 and 1.0.
 *
 * ## Example
 *
 * ```gleam
 * rgb(0.5, 0.2, 0.8)  // Purple
 * ```
 */
export function rgb(r, g, b) {
  return new $model.Rgba(r, g, b, 1.0);
}

/**
 * Create a color from red, green, blue, and alpha channels.
 *
 * Each channel takes a value between 0.0 and 1.0.
 *
 * ## Example
 *
 * ```gleam
 * rgba(1.0, 0.0, 0.0, 0.5)  // Semi-transparent red
 * ```
 */
export function rgba(r, g, b, a) {
  return new $model.Rgba(r, g, b, a);
}

/**
 * Create a color from red, green, and blue channels.
 *
 * Each channel takes a value between 0 and 255.
 *
 * ## Example
 *
 * ```gleam
 * rgb255(128, 50, 200)  // Purple
 * ```
 */
export function rgb255(red, green, blue) {
  return new $model.Rgba(
    $int.to_float(red) / 255.0,
    $int.to_float(green) / 255.0,
    $int.to_float(blue) / 255.0,
    1.0,
  );
}

/**
 * Create a color from red, green, blue, and alpha channels.
 *
 * RGB channels take values between 0 and 255.
 * Alpha takes a value between 0.0 and 1.0.
 *
 * ## Example
 *
 * ```gleam
 * rgba255(255, 0, 0, 0.5)  // Semi-transparent red
 * ```
 */
export function rgba255(red, green, blue, alpha) {
  return new $model.Rgba(
    $int.to_float(red) / 255.0,
    $int.to_float(green) / 255.0,
    $int.to_float(blue) / 255.0,
    alpha,
  );
}

/**
 * A length in pixels.
 *
 * ## Example
 *
 * ```gleam
 * el([width(px(200)), height(px(100))], text("Fixed size"))
 * ```
 */
export function px(value) {
  return new $model.Px(value);
}

/**
 * Fill the available space proportionally.
 *
 * ## Example
 *
 * ```gleam
 * row([], [
 *   el([width(fill_portion(2))], text("Takes 2/3")),
 *   el([width(fill_portion(1))], text("Takes 1/3")),
 * ])
 * ```
 */
export function fill_portion(portion) {
  return new $model.Fill(portion);
}

/**
 * Set a maximum size.
 *
 * ## Example
 *
 * ```gleam
 * el([width(maximum(500, fill))], text("Max 500px wide"))
 * ```
 */
export function maximum(max, length) {
  return new $model.Max(max, length);
}

/**
 * Set a minimum size.
 *
 * ## Example
 *
 * ```gleam
 * el([width(minimum(100, shrink))], text("At least 100px"))
 * ```
 */
export function minimum(min, length) {
  return new $model.Min(min, length);
}

/**
 * Display a string of text.
 *
 * ## Example
 *
 * ```gleam
 * text("Hello, world!")
 * ```
 */
export function text(content) {
  return new $model.Text(content);
}

/**
 * Create an element that wraps a single child.
 *
 * ## Example
 *
 * ```gleam
 * el([padding(20), center_x], text("Centered with padding"))
 * ```
 */
export function el(attributes, child) {
  return $model.element(
    new $model.AsEl(),
    new $model.Generic(),
    attributes,
    new $model.Unkeyed(toList([child])),
  );
}

/**
 * Layout children horizontally.
 *
 * ## Example
 *
 * ```gleam
 * row([spacing(10)], [
 *   text("First"),
 *   text("Second"),
 *   text("Third"),
 * ])
 * ```
 */
export function row(attributes, children) {
  return $model.element(
    new $model.AsRow(),
    new $model.Generic(),
    attributes,
    new $model.Unkeyed(children),
  );
}

/**
 * Set the height of an element.
 *
 * ## Example
 *
 * ```gleam
 * el([height(px(100))], text("100px tall"))
 * el([height(fill)], text("Fills available height"))
 * ```
 */
export function height(length) {
  return new $model.Height(length);
}

/**
 * Set the width of an element.
 *
 * ## Example
 *
 * ```gleam
 * el([width(px(200))], text("200px wide"))
 * el([width(fill)], text("Fills available width"))
 * ```
 */
export function width(length) {
  return new $model.Width(length);
}

/**
 * Layout children horizontally, wrapping to new lines when needed.
 *
 * ## Example
 *
 * ```gleam
 * wrapped_row([spacing(5)], [
 *   text("This"),
 *   text("will"),
 *   text("wrap"),
 * ])
 * ```
 */
export function wrapped_row(attributes, children) {
  return $model.element(
    new $model.AsRow(),
    new $model.Generic(),
    listPrepend(
      new $model.Class(
        $flag.none,
        ((($classes.content_left + " ") + $classes.content_center_y) + " ") + $classes.wrapped,
      ),
      listPrepend(width(shrink), listPrepend(height(shrink), attributes)),
    ),
    new $model.Unkeyed(children),
  );
}

/**
 * Layout children vertically.
 *
 * ## Example
 *
 * ```gleam
 * column([spacing(10)], [
 *   text("First"),
 *   text("Second"),
 *   text("Third"),
 * ])
 * ```
 */
export function column(attributes, children) {
  return $model.element(
    new $model.AsColumn(),
    new $model.Generic(),
    attributes,
    new $model.Unkeyed(children),
  );
}

/**
 * Text that wraps with spacing between inline elements.
 *
 * This is useful for text with inline elements like links or emphasis.
 *
 * ## Example
 *
 * ```gleam
 * paragraph([], [
 *   text("This is a "),
 *   el([font_bold], text("bold")),
 *   text(" word."),
 * ])
 * ```
 */
export function paragraph(attributes, children) {
  return $model.element(
    new $model.AsParagraph(),
    new $model.Generic(),
    attributes,
    new $model.Unkeyed(children),
  );
}

/**
 * Multiple paragraphs with spacing between them.
 *
 * ## Example
 *
 * ```gleam
 * text_column([spacing(20)], [
 *   paragraph([], [text("First paragraph.")]),
 *   paragraph([], [text("Second paragraph.")]),
 * ])
 * ```
 */
export function text_column(attributes, children) {
  return $model.element(
    new $model.AsTextColumn(),
    new $model.Generic(),
    attributes,
    new $model.Unkeyed(children),
  );
}

/**
 * Set padding on all sides.
 *
 * ## Example
 *
 * ```gleam
 * el([padding(20)], text("20px padding on all sides"))
 * ```
 */
export function padding(value) {
  let p = $int.to_float(value);
  return new $model.StyleClass(
    $flag.padding,
    new $model.PaddingStyle("p-" + $int.to_string(value), p, p, p, p),
  );
}

/**
 * Set horizontal and vertical padding separately.
 *
 * ## Example
 *
 * ```gleam
 * el([padding_xy(20, 10)], text("20px horizontal, 10px vertical"))
 * ```
 */
export function padding_xy(x, y) {
  let $ = x === y;
  if ($) {
    let p = $int.to_float(x);
    return new $model.StyleClass(
      $flag.padding,
      new $model.PaddingStyle("p-" + $int.to_string(x), p, p, p, p),
    );
  } else {
    let px$1 = $int.to_float(x);
    let py = $int.to_float(y);
    return new $model.StyleClass(
      $flag.padding,
      new $model.PaddingStyle(
        (("p-" + $int.to_string(x)) + "-") + $int.to_string(y),
        py,
        px$1,
        py,
        px$1,
      ),
    );
  }
}

/**
 * Set padding on each side independently.
 *
 * Order is: top, right, bottom, left (clockwise from top)
 *
 * ## Example
 *
 * ```gleam
 * el([padding_each(10, 20, 10, 20)], text("Custom padding"))
 * ```
 */
export function padding_each(top, right, bottom, left) {
  let $ = ((top === right) && (top === bottom)) && (top === left);
  if ($) {
    let p = $int.to_float(top);
    return new $model.StyleClass(
      $flag.padding,
      new $model.PaddingStyle("p-" + $int.to_string(top), p, p, p, p),
    );
  } else {
    return new $model.StyleClass(
      $flag.padding,
      new $model.PaddingStyle(
        $model.padding_name(top, right, bottom, left),
        $int.to_float(top),
        $int.to_float(right),
        $int.to_float(bottom),
        $int.to_float(left),
      ),
    );
  }
}

/**
 * Set spacing between children.
 *
 * ## Example
 *
 * ```gleam
 * row([spacing(10)], [
 *   text("First"),
 *   text("Second"),  // 10px space here
 *   text("Third"),
 * ])
 * ```
 */
export function spacing(value) {
  return new $model.StyleClass(
    $flag.spacing,
    new $model.SpacingStyle($model.spacing_name(value, value), value, value),
  );
}

/**
 * Set horizontal and vertical spacing separately.
 *
 * ## Example
 *
 * ```gleam
 * row([spacing_xy(20, 10)], children)
 * ```
 */
export function spacing_xy(x, y) {
  return new $model.StyleClass(
    $flag.spacing,
    new $model.SpacingStyle($model.spacing_name(x, y), x, y),
  );
}

/**
 * A link element.
 *
 * ## Example
 *
 * ```gleam
 * link([center_x], LinkConfig(url: "https://example.com", label: text("Visit us")))
 * ```
 */
export function link(attrs, config) {
  return $model.element(
    new $model.AsEl(),
    new $model.NodeName("a"),
    listPrepend(
      new $model.Attr($attribute.href(config.url)),
      listPrepend(
        new $model.Attr($attribute.rel("noopener noreferrer")),
        listPrepend(
          width(shrink),
          listPrepend(
            height(shrink),
            listPrepend(
              new $model.Class(
                $flag.none,
                ((($classes.content_center_x + " ") + $classes.content_center_y) + " ") + $classes.link,
              ),
              attrs,
            ),
          ),
        ),
      ),
    ),
    new $model.Unkeyed(toList([config.label])),
  );
}

/**
 * A link that opens in a new tab.
 *
 * ## Example
 *
 * ```gleam
 * new_tab_link([], LinkConfig(url: "https://example.com", label: text("Open in new tab")))
 * ```
 */
export function new_tab_link(attrs, config) {
  return $model.element(
    new $model.AsEl(),
    new $model.NodeName("a"),
    listPrepend(
      new $model.Attr($attribute.href(config.url)),
      listPrepend(
        new $model.Attr($attribute.rel("noopener noreferrer")),
        listPrepend(
          new $model.Attr($attribute.target("_blank")),
          listPrepend(
            width(shrink),
            listPrepend(
              height(shrink),
              listPrepend(
                new $model.Class(
                  $flag.none,
                  ((($classes.content_center_x + " ") + $classes.content_center_y) + " ") + $classes.link,
                ),
                attrs,
              ),
            ),
          ),
        ),
      ),
    ),
    new $model.Unkeyed(toList([config.label])),
  );
}

/**
 * A link for downloading a file.
 *
 * ## Example
 *
 * ```gleam
 * download([], LinkConfig(url: "/files/document.pdf", label: text("Download PDF")))
 * ```
 */
export function download(attrs, config) {
  return $model.element(
    new $model.AsEl(),
    new $model.NodeName("a"),
    listPrepend(
      new $model.Attr($attribute.href(config.url)),
      listPrepend(
        new $model.Attr($attribute.download("")),
        listPrepend(
          width(shrink),
          listPrepend(
            height(shrink),
            listPrepend(
              new $model.Class(
                $flag.none,
                ((($classes.content_center_x + " ") + $classes.content_center_y) + " ") + $classes.link,
              ),
              attrs,
            ),
          ),
        ),
      ),
    ),
    new $model.Unkeyed(toList([config.label])),
  );
}

/**
 * Display an image.
 *
 * The `description` field is used for the `alt` attribute, providing accessibility.
 * Describe what someone would need to know if they couldn't see the image.
 *
 * ## Example
 *
 * ```gleam
 * image([width(px(200))], ImageConfig(
 *   src: "/images/logo.png",
 *   description: "Company logo"
 * ))
 * ```
 */
export function image(attrs, config) {
  let _block;
  let _pipe = attrs;
  _block = $list.filter(
    _pipe,
    (attr) => {
      if (attr instanceof $model.Width) {
        return true;
      } else if (attr instanceof $model.Height) {
        return true;
      } else {
        return false;
      }
    },
  );
  let image_attrs = _block;
  return $model.element(
    new $model.AsEl(),
    new $model.Generic(),
    listPrepend(new $model.Class($flag.none, $classes.image_container), attrs),
    new $model.Unkeyed(
      toList([
        $model.element(
          new $model.AsEl(),
          new $model.NodeName("img"),
          listPrepend(
            new $model.Attr($attribute.src(config.src)),
            listPrepend(
              new $model.Attr($attribute.alt(config.description)),
              image_attrs,
            ),
          ),
          new $model.Unkeyed(toList([])),
        ),
      ]),
    ),
  );
}

/**
 * Make an element transparent and ignore mouse/touch events.
 *
 * The element will still take up space in the layout.
 *
 * ## Example
 *
 * ```gleam
 * el([transparent(True)], text("You can't see or click me!"))
 * ```
 */
export function transparent(is_transparent) {
  if (is_transparent) {
    return new $model.StyleClass(
      $flag.transparency,
      new $model.Transparency("transparent", 1.0),
    );
  } else {
    return new $model.StyleClass(
      $flag.transparency,
      new $model.Transparency("visible", 0.0),
    );
  }
}

/**
 * Set the opacity of an element.
 *
 * Takes a value between 0.0 (fully transparent) and 1.0 (fully opaque).
 * This is semantically equivalent to CSS opacity.
 *
 * ## Example
 *
 * ```gleam
 * el([alpha(0.5)], text("Half transparent"))
 * ```
 */
export function alpha(opacity) {
  let _block;
  let _pipe = opacity;
  let _pipe$1 = $float.max(_pipe, 0.0);
  let _pipe$2 = $float.min(_pipe$1, 1.0);
  _block = ((x) => { return 1.0 - x; })(_pipe$2);
  let transparency = _block;
  let class_name = "transparency-" + $model.float_class(transparency);
  return new $model.StyleClass(
    $flag.transparency,
    new $model.Transparency(class_name, transparency),
  );
}

/**
 * Scale an element.
 *
 * ## Example
 *
 * ```gleam
 * el([scale(1.5)], text("150% size"))
 * ```
 */
export function scale(factor) {
  return new $model.TransformComponent(
    $flag.scale,
    new $model.Scale([factor, factor, 1.0]),
  );
}

/**
 * Rotate an element.
 *
 * The angle is in radians. Use functions like `degrees` to convert from degrees.
 *
 * ## Example
 *
 * ```gleam
 * el([rotate(3.14159)], text("Upside down"))
 * ```
 */
export function rotate(angle) {
  return new $model.TransformComponent(
    $flag.rotate,
    new $model.Rotate([0.0, 0.0, 1.0], angle),
  );
}

/**
 * Move an element up.
 *
 * ## Example
 *
 * ```gleam
 * el([move_up(10.0)], text("Shifted up 10px"))
 * ```
 */
export function move_up(distance) {
  return new $model.TransformComponent(
    $flag.move_y,
    new $model.MoveY(0.0 - distance),
  );
}

/**
 * Move an element down.
 *
 * ## Example
 *
 * ```gleam
 * el([move_down(10.0)], text("Shifted down 10px"))
 * ```
 */
export function move_down(distance) {
  return new $model.TransformComponent($flag.move_y, new $model.MoveY(distance));
}

/**
 * Move an element right.
 *
 * ## Example
 *
 * ```gleam
 * el([move_right(10.0)], text("Shifted right 10px"))
 * ```
 */
export function move_right(distance) {
  return new $model.TransformComponent($flag.move_x, new $model.MoveX(distance));
}

/**
 * Move an element left.
 *
 * ## Example
 *
 * ```gleam
 * el([move_left(10.0)], text("Shifted left 10px"))
 * ```
 */
export function move_left(distance) {
  return new $model.TransformComponent(
    $flag.move_x,
    new $model.MoveX(0.0 - distance),
  );
}

/**
 * Place an element above the current element.
 *
 * This element will not affect the layout - it's positioned absolutely.
 *
 * ```gleam
 * el([above(text("Tooltip!"))], text("Hover me"))
 * ```
 */
export function above(element) {
  return new $model.Nearby(new $model.Above(), element);
}

/**
 * Place an element below the current element.
 *
 * ```gleam
 * el([below(dropdown_menu)], button_content)
 * ```
 */
export function below(element) {
  return new $model.Nearby(new $model.Below(), element);
}

/**
 * Place an element to the right of the current element.
 *
 * ```gleam
 * el([on_right(label)], input_field)
 * ```
 */
export function on_right(element) {
  return new $model.Nearby(new $model.OnRight(), element);
}

/**
 * Place an element to the left of the current element.
 *
 * ```gleam
 * el([on_left(icon)], text_content)
 * ```
 */
export function on_left(element) {
  return new $model.Nearby(new $model.OnLeft(), element);
}

/**
 * Place an element in front of the current element (higher z-index).
 *
 * ```gleam
 * el([in_front(overlay)], main_content)
 * ```
 */
export function in_front(element) {
  return new $model.Nearby(new $model.InFront(), element);
}

/**
 * Place an element behind the current element's content (lower z-index).
 *
 * ```gleam
 * el([behind_content(background_decoration)], foreground_content)
 * ```
 */
export function behind_content(element) {
  return new $model.Nearby(new $model.Behind(), element);
}

function convert_layout_options(opts) {
  return $list.map(
    opts,
    (opt) => {
      if (opt instanceof NoHover) {
        return new $model.HoverOption(new $model.NoHover());
      } else if (opt instanceof ForceHover) {
        return new $model.HoverOption(new $model.ForceHover());
      } else if (opt instanceof FocusStyle) {
        let style = opt.style;
        return new $model.FocusStyleOption(style);
      } else {
        return new $model.RenderModeOption(new $model.NoStaticStyleSheet());
      }
    },
  );
}

/**
 * Same as `layout` but you can provide rendering options.
 *
 * ```gleam
 * import lustre/stylish as el
 * 
 * el.layout_with(
 *   el.LayoutOptions(options: [el.NoHover]),
 *   [],
 *   view()
 * )
 * ```
 */
export function layout_with(config, attrs, child) {
  let internal_options = convert_layout_options(config.options);
  let classes_string = ((($classes.root + " ") + $classes.any) + " ") + $classes.single;
  return $model.render_root(
    internal_options,
    $list.flatten(
      toList([
        toList([$model.html_class_attr(classes_string)]),
        $model.root_style(),
        attrs,
      ]),
    ),
    child,
  );
}

/**
 * Convert an Element into HTML that can be displayed.
 *
 * This is your top-level node where you turn `Element` into `Html`.
 *
 * ```gleam
 * import lustre
 * import lustre/stylish as el
 * 
 * pub fn main() {
 *   let app = lustre.element(el.layout([], view()))
 *   let assert Ok(_) = lustre.start(app, "#app", Nil)
 * }
 * ```
 */
export function layout(attrs, child) {
  return layout_with(new LayoutOptions(toList([])), attrs, child);
}

/**
 * Embed raw Lustre HTML elements.
 *
 * Use this to embed standard HTML elements that don't need elm-ui styling.
 *
 * ```gleam
 * import lustre/element/html
 * 
 * el([], html(html.video([attribute.src("video.mp4")], [])))
 * ```
 */
export function html(lustre_element) {
  return new $model.Unstyled((_) => { return lustre_element; });
}

/**
 * Convert a Lustre attribute to an Element attribute.
 *
 * ```gleam
 * import lustre/attribute as attr
 * 
 * el([html_attribute(attr.id("my-id"))], content)
 * ```
 */
export function html_attribute(attr) {
  return new $model.Attr(attr);
}

/**
 * Transform the messages produced by an Element.
 *
 * ```gleam
 * map(ButtonClicked, button_element)
 * ```
 */
export function map(f, element) {
  return $model.map(f, element);
}

/**
 * Transform the messages produced by an Attribute.
 *
 * ```gleam
 * map_attribute(ButtonClicked, on_click_attr)
 * ```
 */
export function map_attribute(f, attr) {
  return $model.map_attr(f, attr);
}

/**
 * Style an element when the mouse is over it.
 *
 * Note: This is a simplified implementation. For full pseudo-class support,
 * you may need to use CSS directly via html_attribute.
 *
 * ```gleam
 * import lustre/attribute
 * 
 * el([html_attribute(attribute.class("hoverable"))], text("Hover me"))
 * ```
 */
export function mouse_over(styles) {
  if (styles instanceof $Empty) {
    return new $model.NoAttribute();
  } else {
    let attr = styles.head.attribute;
    return attr;
  }
}

/**
 * Style an element when it's being clicked.
 *
 * Note: This is a simplified implementation. For full pseudo-class support,
 * you may need to use CSS directly via html_attribute.
 *
 * ```gleam
 * el([mouse_down([Decoration(scale(0.95))])], text("Click me"))
 * ```
 */
export function mouse_down(styles) {
  if (styles instanceof $Empty) {
    return new $model.NoAttribute();
  } else {
    let attr = styles.head.attribute;
    return attr;
  }
}

/**
 * Style an element when it has focus.
 *
 * Note: This is a simplified implementation. For full pseudo-class support,
 * you may need to use CSS directly via html_attribute.
 *
 * ```gleam
 * el([focused([Decoration(alpha(1.0))])], input_element)
 * ```
 */
export function focused(styles) {
  if (styles instanceof $Empty) {
    return new $model.NoAttribute();
  } else {
    let attr = styles.head.attribute;
    return attr;
  }
}

/**
 * Classify a device based on window dimensions.
 *
 * Useful for responsive layouts:
 * - Phone: width <= 600px
 * - Tablet: width <= 1200px
 * - Desktop: width <= 1800px
 * - BigDesktop: width > 1800px
 *
 * ```gleam
 * case classify_device(Device(width: 800, height: 600)) {
 *   Device(Tablet, Landscape) -> tablet_layout()
 *   Device(Phone, _) -> mobile_layout()
 *   _ -> desktop_layout()
 * }
 * ```
 */
export function classify_device(window) {
  let width$1;
  let height$1;
  width$1 = window[0];
  height$1 = window[1];
  let _block;
  {
    let w = width$1;
    if (w <= 600) {
      _block = new Phone();
    } else {
      let w = width$1;
      if (w <= 1200) {
        _block = new Tablet();
      } else {
        let w = width$1;
        if (w <= 1800) {
          _block = new Desktop();
        } else {
          _block = new BigDesktop();
        }
      }
    }
  }
  let class$ = _block;
  let _block$1;
  let $ = width$1 >= height$1;
  if ($) {
    _block$1 = new Landscape();
  } else {
    _block$1 = new Portrait();
  }
  let orientation = _block$1;
  return new Device(class$, orientation);
}

function modular_down(loop$base, loop$ratio, loop$step) {
  while (true) {
    let base = loop$base;
    let ratio = loop$ratio;
    let step = loop$step;
    let $ = step >= 0;
    if ($) {
      return base;
    } else {
      loop$base = divideFloat(base, ratio);
      loop$ratio = ratio;
      loop$step = step + 1;
    }
  }
}

function modular_up(loop$base, loop$ratio, loop$step) {
  while (true) {
    let base = loop$base;
    let ratio = loop$ratio;
    let step = loop$step;
    let $ = step <= 0;
    if ($) {
      return base;
    } else {
      loop$base = base * ratio;
      loop$ratio = ratio;
      loop$step = step - 1;
    }
  }
}

/**
 * Create a modular scale.
 *
 * A modular scale is a sequence of numbers where each value is the previous
 * value multiplied by a ratio. Useful for creating harmonious font sizes.
 *
 * ```gleam
 * // Golden ratio scale
 * let scale = modular(16.0, 1.618, _)
 * 
 * font.size(float.round(scale(0)))  // 16
 * font.size(float.round(scale(1)))  // 26
 * font.size(float.round(scale(2)))  // 42
 * font.size(float.round(scale(-1))) // 10
 * ```
 */
export function modular(base, ratio, step) {
  if (step === 0) {
    return base;
  } else {
    let s = step;
    if (s > 0) {
      return modular_up(base, ratio, s);
    } else {
      return modular_down(base, ratio, step);
    }
  }
}

/**
 * Highlight the boundaries of this element for debugging.
 *
 * Adds a border and background to show the element's size and position.
 *
 * ```gleam
 * el([explain(Layout)], mysterious_element)
 * ```
 */
export function explain(reason) {
  return new $model.StyleClass(
    $flag.border_style,
    new $model.Single("explain", "border", "2px dashed red !important"),
  );
}
