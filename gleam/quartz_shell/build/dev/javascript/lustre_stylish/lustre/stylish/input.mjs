import * as $float from "../../../gleam_stdlib/gleam/float.mjs";
import * as $list from "../../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../../gleam_stdlib/gleam/option.mjs";
import { None, Some } from "../../../gleam_stdlib/gleam/option.mjs";
import * as $attribute from "../../../lustre/lustre/attribute.mjs";
import * as $event from "../../../lustre/lustre/event.mjs";
import { Ok, toList, prepend as listPrepend, CustomType as $CustomType, isEqual } from "../../gleam.mjs";
import * as $stylish from "../../lustre/stylish.mjs";
import {
  center_x,
  center_y,
  el,
  fill,
  height,
  none,
  padding_xy,
  pointer,
  px,
  rgb,
  rgba,
  row,
  shrink,
  spacing,
  width,
} from "../../lustre/stylish.mjs";
import * as $background from "../../lustre/stylish/background.mjs";
import * as $border from "../../lustre/stylish/border.mjs";
import * as $font from "../../lustre/stylish/font.mjs";
import * as $classes from "../../lustre/stylish/internal/classes.mjs";
import * as $flag from "../../lustre/stylish/internal/flag.mjs";
import * as $model from "../../lustre/stylish/internal/model.mjs";
import * as $region from "../../lustre/stylish/region.mjs";

class Label extends $CustomType {
  constructor(location, attributes, content) {
    super();
    this.location = location;
    this.attributes = attributes;
    this.content = content;
  }
}

class HiddenLabel extends $CustomType {
  constructor(text) {
    super();
    this.text = text;
  }
}

class OnRight extends $CustomType {}

class OnLeft extends $CustomType {}

class Above extends $CustomType {}

class Below extends $CustomType {}

class Placeholder extends $CustomType {
  constructor(attributes, content) {
    super();
    this.attributes = attributes;
    this.content = content;
  }
}

export class ButtonConfig extends $CustomType {
  constructor(on_press, label) {
    super();
    this.on_press = on_press;
    this.label = label;
  }
}
export const ButtonConfig$ButtonConfig = (on_press, label) =>
  new ButtonConfig(on_press, label);
export const ButtonConfig$isButtonConfig = (value) =>
  value instanceof ButtonConfig;
export const ButtonConfig$ButtonConfig$on_press = (value) => value.on_press;
export const ButtonConfig$ButtonConfig$0 = (value) => value.on_press;
export const ButtonConfig$ButtonConfig$label = (value) => value.label;
export const ButtonConfig$ButtonConfig$1 = (value) => value.label;

export class CheckboxConfig extends $CustomType {
  constructor(on_change, icon, checked, label) {
    super();
    this.on_change = on_change;
    this.icon = icon;
    this.checked = checked;
    this.label = label;
  }
}
export const CheckboxConfig$CheckboxConfig = (on_change, icon, checked, label) =>
  new CheckboxConfig(on_change, icon, checked, label);
export const CheckboxConfig$isCheckboxConfig = (value) =>
  value instanceof CheckboxConfig;
export const CheckboxConfig$CheckboxConfig$on_change = (value) =>
  value.on_change;
export const CheckboxConfig$CheckboxConfig$0 = (value) => value.on_change;
export const CheckboxConfig$CheckboxConfig$icon = (value) => value.icon;
export const CheckboxConfig$CheckboxConfig$1 = (value) => value.icon;
export const CheckboxConfig$CheckboxConfig$checked = (value) => value.checked;
export const CheckboxConfig$CheckboxConfig$2 = (value) => value.checked;
export const CheckboxConfig$CheckboxConfig$label = (value) => value.label;
export const CheckboxConfig$CheckboxConfig$3 = (value) => value.label;

export class TextConfig extends $CustomType {
  constructor(on_change, text, placeholder, label) {
    super();
    this.on_change = on_change;
    this.text = text;
    this.placeholder = placeholder;
    this.label = label;
  }
}
export const TextConfig$TextConfig = (on_change, text, placeholder, label) =>
  new TextConfig(on_change, text, placeholder, label);
export const TextConfig$isTextConfig = (value) => value instanceof TextConfig;
export const TextConfig$TextConfig$on_change = (value) => value.on_change;
export const TextConfig$TextConfig$0 = (value) => value.on_change;
export const TextConfig$TextConfig$text = (value) => value.text;
export const TextConfig$TextConfig$1 = (value) => value.text;
export const TextConfig$TextConfig$placeholder = (value) => value.placeholder;
export const TextConfig$TextConfig$2 = (value) => value.placeholder;
export const TextConfig$TextConfig$label = (value) => value.label;
export const TextConfig$TextConfig$3 = (value) => value.label;

export class PasswordConfig extends $CustomType {
  constructor(on_change, text, placeholder, label, show) {
    super();
    this.on_change = on_change;
    this.text = text;
    this.placeholder = placeholder;
    this.label = label;
    this.show = show;
  }
}
export const PasswordConfig$PasswordConfig = (on_change, text, placeholder, label, show) =>
  new PasswordConfig(on_change, text, placeholder, label, show);
export const PasswordConfig$isPasswordConfig = (value) =>
  value instanceof PasswordConfig;
export const PasswordConfig$PasswordConfig$on_change = (value) =>
  value.on_change;
export const PasswordConfig$PasswordConfig$0 = (value) => value.on_change;
export const PasswordConfig$PasswordConfig$text = (value) => value.text;
export const PasswordConfig$PasswordConfig$1 = (value) => value.text;
export const PasswordConfig$PasswordConfig$placeholder = (value) =>
  value.placeholder;
export const PasswordConfig$PasswordConfig$2 = (value) => value.placeholder;
export const PasswordConfig$PasswordConfig$label = (value) => value.label;
export const PasswordConfig$PasswordConfig$3 = (value) => value.label;
export const PasswordConfig$PasswordConfig$show = (value) => value.show;
export const PasswordConfig$PasswordConfig$4 = (value) => value.show;

export class MultilineConfig extends $CustomType {
  constructor(on_change, text, placeholder, label, spellcheck) {
    super();
    this.on_change = on_change;
    this.text = text;
    this.placeholder = placeholder;
    this.label = label;
    this.spellcheck = spellcheck;
  }
}
export const MultilineConfig$MultilineConfig = (on_change, text, placeholder, label, spellcheck) =>
  new MultilineConfig(on_change, text, placeholder, label, spellcheck);
export const MultilineConfig$isMultilineConfig = (value) =>
  value instanceof MultilineConfig;
export const MultilineConfig$MultilineConfig$on_change = (value) =>
  value.on_change;
export const MultilineConfig$MultilineConfig$0 = (value) => value.on_change;
export const MultilineConfig$MultilineConfig$text = (value) => value.text;
export const MultilineConfig$MultilineConfig$1 = (value) => value.text;
export const MultilineConfig$MultilineConfig$placeholder = (value) =>
  value.placeholder;
export const MultilineConfig$MultilineConfig$2 = (value) => value.placeholder;
export const MultilineConfig$MultilineConfig$label = (value) => value.label;
export const MultilineConfig$MultilineConfig$3 = (value) => value.label;
export const MultilineConfig$MultilineConfig$spellcheck = (value) =>
  value.spellcheck;
export const MultilineConfig$MultilineConfig$4 = (value) => value.spellcheck;

class TextInputNode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}

class TextArea extends $CustomType {}

export class SliderConfig extends $CustomType {
  constructor(on_change, label, min, max, value, thumb, step) {
    super();
    this.on_change = on_change;
    this.label = label;
    this.min = min;
    this.max = max;
    this.value = value;
    this.thumb = thumb;
    this.step = step;
  }
}
export const SliderConfig$SliderConfig = (on_change, label, min, max, value, thumb, step) =>
  new SliderConfig(on_change, label, min, max, value, thumb, step);
export const SliderConfig$isSliderConfig = (value) =>
  value instanceof SliderConfig;
export const SliderConfig$SliderConfig$on_change = (value) => value.on_change;
export const SliderConfig$SliderConfig$0 = (value) => value.on_change;
export const SliderConfig$SliderConfig$label = (value) => value.label;
export const SliderConfig$SliderConfig$1 = (value) => value.label;
export const SliderConfig$SliderConfig$min = (value) => value.min;
export const SliderConfig$SliderConfig$2 = (value) => value.min;
export const SliderConfig$SliderConfig$max = (value) => value.max;
export const SliderConfig$SliderConfig$3 = (value) => value.max;
export const SliderConfig$SliderConfig$value = (value) => value.value;
export const SliderConfig$SliderConfig$4 = (value) => value.value;
export const SliderConfig$SliderConfig$thumb = (value) => value.thumb;
export const SliderConfig$SliderConfig$5 = (value) => value.thumb;
export const SliderConfig$SliderConfig$step = (value) => value.step;
export const SliderConfig$SliderConfig$6 = (value) => value.step;

class Thumb extends $CustomType {
  constructor(attributes) {
    super();
    this.attributes = attributes;
  }
}

export class RadioConfig extends $CustomType {
  constructor(on_change, options, selected, label) {
    super();
    this.on_change = on_change;
    this.options = options;
    this.selected = selected;
    this.label = label;
  }
}
export const RadioConfig$RadioConfig = (on_change, options, selected, label) =>
  new RadioConfig(on_change, options, selected, label);
export const RadioConfig$isRadioConfig = (value) =>
  value instanceof RadioConfig;
export const RadioConfig$RadioConfig$on_change = (value) => value.on_change;
export const RadioConfig$RadioConfig$0 = (value) => value.on_change;
export const RadioConfig$RadioConfig$options = (value) => value.options;
export const RadioConfig$RadioConfig$1 = (value) => value.options;
export const RadioConfig$RadioConfig$selected = (value) => value.selected;
export const RadioConfig$RadioConfig$2 = (value) => value.selected;
export const RadioConfig$RadioConfig$label = (value) => value.label;
export const RadioConfig$RadioConfig$3 = (value) => value.label;

class Row extends $CustomType {}

class Column extends $CustomType {}

class RadioOption extends $CustomType {
  constructor(value, view) {
    super();
    this.value = value;
    this.view = view;
  }
}

export class Idle extends $CustomType {}
export const OptionState$Idle = () => new Idle();
export const OptionState$isIdle = (value) => value instanceof Idle;

export class Focused extends $CustomType {}
export const OptionState$Focused = () => new Focused();
export const OptionState$isFocused = (value) => value instanceof Focused;

export class Selected extends $CustomType {}
export const OptionState$Selected = () => new Selected();
export const OptionState$isSelected = (value) => value instanceof Selected;

/**
 * Create a label positioned above the input
 */
export function label_above(attributes, content) {
  return new Label(new Above(), attributes, content);
}

/**
 * Create a label positioned below the input
 */
export function label_below(attributes, content) {
  return new Label(new Below(), attributes, content);
}

/**
 * Create a label positioned to the left of the input
 */
export function label_left(attributes, content) {
  return new Label(new OnLeft(), attributes, content);
}

/**
 * Create a label positioned to the right of the input
 */
export function label_right(attributes, content) {
  return new Label(new OnRight(), attributes, content);
}

/**
 * Create a hidden label (for accessibility only).
 */
export function label_hidden(text) {
  return new HiddenLabel(text);
}

function is_hidden_label(label) {
  if (label instanceof HiddenLabel) {
    return true;
  } else {
    return false;
  }
}

/**
 * Create placeholder text for an input
 */
export function placeholder(attributes, content) {
  return new Placeholder(attributes, content);
}

/**
 * Mark an input to be focused when the page loads
 */
export function focused_on_load() {
  return new $model.Attr($attribute.attribute("autofocus", "true"));
}

/**
 * Check if an attribute is a focus pseudo-selector
 * 
 * @ignore
 */
function has_focus_style(attr) {
  if (attr instanceof $model.StyleClass) {
    let $ = attr.style;
    if ($ instanceof $model.PseudoSelector) {
      let $1 = $.pseudo;
      if ($1 instanceof $model.Focus) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
}

/**
 * Check if any attribute contains a focus style, if not add "focusable" class
 * 
 * @ignore
 */
function focus_default(attrs) {
  let $ = $list.any(attrs, has_focus_style);
  if ($) {
    return new $model.NoAttribute();
  } else {
    return $model.html_class_attr("focusable");
  }
}

/**
 * A button with optional onClick behavior.
 * 
 * The button will trigger on click. (TODO: Add Enter and Space key support)
 */
export function button(attributes, config) {
  let base_attrs = toList([
    width(shrink),
    height(shrink),
    $model.html_class_attr(
      ((((($classes.content_center_x + " ") + $classes.content_center_y) + " ") + $classes.se_button) + " ") + $classes.no_text_selection,
    ),
    pointer,
    focus_default(attributes),
    new $model.Describe(new $model.Button()),
    new $model.Attr($attribute.attribute("tabindex", "0")),
  ]);
  let _block;
  let $ = config.on_press;
  if ($ instanceof Some) {
    let msg = $[0];
    _block = toList([new $model.Attr($event.on_click(msg))]);
  } else {
    _block = toList([new $model.Attr($attribute.attribute("disabled", "true"))]);
  }
  let interactive_attrs = _block;
  return $model.element(
    new $model.AsEl(),
    new $model.NodeName("div"),
    $list.flatten(toList([base_attrs, interactive_attrs, attributes])),
    new $model.Unkeyed(toList([config.label])),
  );
}

function apply_label(attrs, label, input) {
  if (label instanceof Label) {
    let position = label.location;
    let label_attrs = label.attributes;
    let label_content = label.content;
    let label_el = $model.element(
      new $model.AsEl(),
      new $model.Generic(),
      label_attrs,
      new $model.Unkeyed(toList([label_content])),
    );
    if (position instanceof OnRight) {
      return $model.element(
        new $model.AsRow(),
        new $model.NodeName("label"),
        attrs,
        new $model.Unkeyed(toList([input, label_el])),
      );
    } else if (position instanceof OnLeft) {
      return $model.element(
        new $model.AsRow(),
        new $model.NodeName("label"),
        attrs,
        new $model.Unkeyed(toList([label_el, input])),
      );
    } else if (position instanceof Above) {
      return $model.element(
        new $model.AsColumn(),
        new $model.NodeName("label"),
        attrs,
        new $model.Unkeyed(toList([label_el, input])),
      );
    } else {
      return $model.element(
        new $model.AsColumn(),
        new $model.NodeName("label"),
        attrs,
        new $model.Unkeyed(toList([input, label_el])),
      );
    }
  } else {
    let text = label.text;
    return $model.element(
      new $model.AsColumn(),
      new $model.NodeName("label"),
      listPrepend(
        new $model.Attr($attribute.attribute("aria-label", text)),
        attrs,
      ),
      new $model.Unkeyed(toList([input])),
    );
  }
}

/**
 * A checkbox input.
 */
export function checkbox(attributes, config) {
  let checkbox_attrs = toList([
    (() => {
      let $ = is_hidden_label(config.label);
      if ($) {
        return new $model.NoAttribute();
      } else {
        return spacing(6);
      }
    })(),
    new $model.Attr($event.on_click(config.on_change(!config.checked))),
    $region.announce,
    new $model.Attr($attribute.attribute("tabindex", "0")),
    pointer,
    new $model.Attr($attribute.attribute("role", "checkbox")),
    new $model.Attr(
      $attribute.attribute(
        "aria-checked",
        (() => {
          let $ = config.checked;
          if ($) {
            return "true";
          } else {
            return "false";
          }
        })(),
      ),
    ),
    width(fill),
  ]);
  let icon_el = $model.element(
    new $model.AsEl(),
    new $model.Generic(),
    toList([center_y, height(fill), width(shrink)]),
    new $model.Unkeyed(toList([config.icon(config.checked)])),
  );
  return apply_label(
    $list.flatten(toList([checkbox_attrs, attributes])),
    config.label,
    icon_el,
  );
}

/**
 * The default checkbox icon (blue with checkmark when checked)
 */
export function default_checkbox(checked) {
  let check_color = rgb(59.0 / 255.0, 153.0 / 255.0, 252.0 / 255.0);
  let unchecked_color = rgb(211.0 / 255.0, 211.0 / 255.0, 211.0 / 255.0);
  let white = rgb(1.0, 1.0, 1.0);
  return el(
    toList([
      width(px(14)),
      height(px(14)),
      $font.color(white),
      center_y,
      $font.size(9),
      $font.center,
      $border.rounded(3),
      $border.color(
        (() => {
          if (checked) {
            return check_color;
          } else {
            return unchecked_color;
          }
        })(),
      ),
      $border.shadow(
        new $border.ShadowConfig(
          [0.0, 0.0],
          1.0,
          (() => {
            if (checked) {
              return 0.0;
            } else {
              return 1.0;
            }
          })(),
          (() => {
            if (checked) {
              return rgba(238.0 / 255.0, 238.0 / 255.0, 238.0 / 255.0, 0.0);
            } else {
              return rgb(238.0 / 255.0, 238.0 / 255.0, 238.0 / 255.0);
            }
          })(),
        ),
      ),
      $background.color(
        (() => {
          if (checked) {
            return check_color;
          } else {
            return white;
          }
        })(),
      ),
      $border.width(
        (() => {
          if (checked) {
            return 0;
          } else {
            return 1;
          }
        })(),
      ),
      new $model.Nearby(
        new $model.InFront(),
        el(
          toList([
            $border.color(white),
            height(px(6)),
            width(px(9)),
            new $model.TransformComponent(
              $flag.rotate,
              new $model.Rotate([0.0, 0.0, 1.0], -45.0),
            ),
            center_x,
            center_y,
            new $model.TransformComponent($flag.move_y, new $model.MoveY(-1.0)),
            new $model.StyleClass(
              $flag.transparency,
              new $model.Transparency(
                "transparent",
                (() => {
                  if (checked) {
                    return 1.0;
                  } else {
                    return 0.0;
                  }
                })(),
              ),
            ),
            $border.width_each(new $border.WidthEachConfig(0, 0, 2, 2)),
          ]),
          none,
        ),
      ),
    ]),
    none,
  );
}

function default_text_box_style() {
  return toList([
    padding_xy(12, 12),
    $border.rounded(3),
    $border.color(rgb(186.0 / 255.0, 189.0 / 255.0, 182.0 / 255.0)),
    $background.color(rgb(1.0, 1.0, 1.0)),
    $border.width(1),
    spacing(5),
    width(fill),
    height(shrink),
  ]);
}

function text_helper(
  input_type,
  spellchecked,
  autofill,
  attributes,
  on_change,
  value,
  label
) {
  let _block;
  if (input_type instanceof TextInputNode) {
    _block = "input";
  } else {
    _block = "textarea";
  }
  let node_name = _block;
  let _block$1;
  if (input_type instanceof TextInputNode) {
    let t = input_type[0];
    _block$1 = toList([new $model.Attr($attribute.attribute("type", t))]);
  } else {
    _block$1 = toList([]);
  }
  let type_attr = _block$1;
  let _block$2;
  if (autofill instanceof Some) {
    let name = autofill[0];
    _block$2 = toList([
      new $model.Attr($attribute.attribute("autocomplete", name)),
    ]);
  } else {
    _block$2 = toList([]);
  }
  let autofill_attr = _block$2;
  let _block$3;
  if (spellchecked) {
    _block$3 = toList([
      new $model.Attr($attribute.attribute("spellcheck", "true")),
    ]);
  } else {
    _block$3 = toList([
      new $model.Attr($attribute.attribute("spellcheck", "false")),
    ]);
  }
  let spellcheck_attr = _block$3;
  let input_attrs = $list.flatten(
    toList([
      toList([
        new $model.Attr($attribute.value(value)),
        new $model.Attr($event.on_input(on_change)),
        new $model.Attr($attribute.attribute("tabindex", "0")),
      ]),
      type_attr,
      autofill_attr,
      spellcheck_attr,
      default_text_box_style(),
      attributes,
    ]),
  );
  let input_el = $model.element(
    new $model.AsEl(),
    new $model.NodeName(node_name),
    input_attrs,
    new $model.Unkeyed(toList([])),
  );
  return apply_label(toList([]), label, input_el);
}

/**
 * A basic text input.
 */
export function text_input(attributes, config) {
  return text_helper(
    new TextInputNode("text"),
    false,
    new None(),
    attributes,
    config.on_change,
    config.text,
    config.label,
  );
}

/**
 * A text input with spell checking enabled.
 */
export function spell_checked(attributes, config) {
  return text_helper(
    new TextInputNode("text"),
    true,
    new None(),
    attributes,
    config.on_change,
    config.text,
    config.label,
  );
}

/**
 * A search input (provides browser hints for search).
 */
export function search(attributes, config) {
  return text_helper(
    new TextInputNode("search"),
    false,
    new None(),
    attributes,
    config.on_change,
    config.text,
    config.label,
  );
}

/**
 * A username input (helps browser autofill).
 */
export function username(attributes, config) {
  return text_helper(
    new TextInputNode("text"),
    false,
    new Some("username"),
    attributes,
    config.on_change,
    config.text,
    config.label,
  );
}

/**
 * An email input (helps browser autofill and validation).
 */
export function email(attributes, config) {
  return text_helper(
    new TextInputNode("email"),
    false,
    new Some("email"),
    attributes,
    config.on_change,
    config.text,
    config.label,
  );
}

/**
 * A new password input (helps browser autofill).
 */
export function new_password(attributes, config) {
  return text_helper(
    new TextInputNode(
      (() => {
        let $ = config.show;
        if ($) {
          return "text";
        } else {
          return "password";
        }
      })(),
    ),
    false,
    new Some("new-password"),
    attributes,
    config.on_change,
    config.text,
    config.label,
  );
}

/**
 * A current password input (helps browser autofill).
 */
export function current_password(attributes, config) {
  return text_helper(
    new TextInputNode(
      (() => {
        let $ = config.show;
        if ($) {
          return "text";
        } else {
          return "password";
        }
      })(),
    ),
    false,
    new Some("current-password"),
    attributes,
    config.on_change,
    config.text,
    config.label,
  );
}

/**
 * A multiline text input (textarea).
 */
export function multiline(attributes, config) {
  return text_helper(
    new TextArea(),
    config.spellcheck,
    new None(),
    attributes,
    config.on_change,
    config.text,
    config.label,
  );
}

/**
 * A slider for selecting numeric values.
 */
export function slider(attributes, config) {
  let _block;
  let $ = config.step;
  if ($ instanceof Some) {
    let s = $[0];
    _block = $attribute.attribute("step", $float.to_string(s));
  } else {
    _block = $attribute.attribute("step", "any");
  }
  let step_attr = _block;
  let slider_attrs = $list.flatten(
    toList([
      toList([
        new $model.Attr($attribute.attribute("type", "range")),
        new $model.Attr(step_attr),
        new $model.Attr(
          $attribute.attribute("min", $float.to_string(config.min)),
        ),
        new $model.Attr(
          $attribute.attribute("max", $float.to_string(config.max)),
        ),
        new $model.Attr(
          $attribute.attribute("value", $float.to_string(config.value)),
        ),
        new $model.Attr(
          $event.on_input(
            (val_str) => {
              let $1 = $float.parse(val_str);
              if ($1 instanceof Ok) {
                let val = $1[0];
                return config.on_change(val);
              } else {
                return config.on_change(0.0);
              }
            },
          ),
        ),
        new $model.Attr($attribute.attribute("tabindex", "0")),
        width(fill),
      ]),
      attributes,
    ]),
  );
  let slider_el = $model.element(
    new $model.AsEl(),
    new $model.NodeName("input"),
    slider_attrs,
    new $model.Unkeyed(toList([])),
  );
  return apply_label(
    toList([
      (() => {
        let $1 = is_hidden_label(config.label);
        if ($1) {
          return new $model.NoAttribute();
        } else {
          return spacing(5);
        }
      })(),
      $region.announce,
    ]),
    config.label,
    slider_el,
  );
}

/**
 * Create a custom slider thumb
 */
export function thumb(attributes) {
  return new Thumb(attributes);
}

/**
 * The default slider thumb (small circle)
 */
export function default_thumb() {
  return new Thumb(
    toList([
      width(px(16)),
      height(px(16)),
      $border.rounded(8),
      $border.width(1),
      $border.color(rgb(0.5, 0.5, 0.5)),
      $background.color(rgb(1.0, 1.0, 1.0)),
    ]),
  );
}

function render_option(on_change, selected, radio_option) {
  let value;
  let state_view;
  value = radio_option.value;
  state_view = radio_option.view;
  let is_selected = isEqual(selected, new Some(value));
  let _block;
  if (is_selected) {
    _block = new Selected();
  } else {
    _block = new Idle();
  }
  let state = _block;
  return el(
    toList([
      pointer,
      new $model.Attr($event.on_click(on_change(value))),
      new $model.Attr($attribute.attribute("tabindex", "0")),
      new $model.Attr($attribute.attribute("role", "radio")),
      new $model.Attr(
        $attribute.attribute(
          "aria-checked",
          (() => {
            if (is_selected) {
              return "true";
            } else {
              return "false";
            }
          })(),
        ),
      ),
    ]),
    state_view(state),
  );
}

function radio_helper(layout, attributes, config) {
  let radio_attrs = toList([
    (() => {
      let $ = is_hidden_label(config.label);
      if ($) {
        return new $model.NoAttribute();
      } else {
        return spacing(5);
      }
    })(),
    $region.announce,
    new $model.Attr($attribute.attribute("role", "radiogroup")),
  ]);
  let options_els = $list.map(
    config.options,
    (opt) => { return render_option(config.on_change, config.selected, opt); },
  );
  let _block;
  if (layout instanceof Row) {
    _block = row(attributes, options_els);
  } else {
    _block = $model.element(
      new $model.AsColumn(),
      new $model.Generic(),
      attributes,
      new $model.Unkeyed(options_els),
    );
  }
  let options_container = _block;
  return apply_label(radio_attrs, config.label, options_container);
}

/**
 * A radio button group (vertical layout).
 */
export function radio(attributes, config) {
  return radio_helper(new Column(), attributes, config);
}

/**
 * A radio button group (horizontal layout).
 */
export function radio_row(attributes, config) {
  return radio_helper(new Row(), attributes, config);
}

function default_radio_option(label, state) {
  let white = rgb(1.0, 1.0, 1.0);
  let selected_color = rgb(59.0 / 255.0, 153.0 / 255.0, 252.0 / 255.0);
  return row(
    toList([spacing(10), width(shrink)]),
    toList([
      el(
        toList([
          width(px(14)),
          height(px(14)),
          $background.color(white),
          $border.rounded(7),
          $border.width(
            (() => {
              if (state instanceof Selected) {
                return 5;
              } else {
                return 1;
              }
            })(),
          ),
          $border.color(
            (() => {
              if (state instanceof Selected) {
                return selected_color;
              } else {
                return rgb(0.5, 0.5, 0.5);
              }
            })(),
          ),
        ]),
        none,
      ),
      label,
    ]),
  );
}

/**
 * Create a radio option with default styling
 */
export function option(value, label) {
  return new RadioOption(
    value,
    (_capture) => { return default_radio_option(label, _capture); },
  );
}

/**
 * Create a radio option with custom state rendering
 */
export function option_with(value, view) {
  return new RadioOption(value, view);
}
