import * as $decode from "../../../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $event from "../../../lustre/lustre/event.mjs";
import * as $stylish from "../../lustre/stylish.mjs";
import * as $model from "../../lustre/stylish/internal/model.mjs";

function succeed(value) {
  return $decode.success(value);
}

/**
 * Fire a message when the element is clicked.
 *
 * ```gleam
 * import lustre_stylish as el
 * import lustre/stylish/events
 * 
 * el.el([events.on_click(ButtonClicked)], el.text("Click me"))
 * ```
 */
export function on_click(msg) {
  return new $model.Attr($event.on_click(msg));
}

/**
 * Fire a message when the element is double-clicked.
 *
 * ```gleam
 * el.el([events.on_double_click(ItemOpened)], list_item)
 * ```
 */
export function on_double_click(msg) {
  return new $model.Attr($event.on("dblclick", succeed(msg)));
}

/**
 * Fire a message when a mouse button is pressed on the element.
 *
 * ```gleam
 * el.el([events.on_mouse_down(DragStarted)], draggable_element)
 * ```
 */
export function on_mouse_down(msg) {
  return new $model.Attr($event.on_mouse_down(msg));
}

/**
 * Fire a message when a mouse button is released on the element.
 *
 * ```gleam
 * el.el([events.on_mouse_up(DragEnded)], draggable_element)
 * ```
 */
export function on_mouse_up(msg) {
  return new $model.Attr($event.on_mouse_up(msg));
}

/**
 * Fire a message when the mouse enters the element.
 *
 * ```gleam
 * el.el([events.on_mouse_enter(HoverStarted)], hoverable_element)
 * ```
 */
export function on_mouse_enter(msg) {
  return new $model.Attr($event.on("mouseenter", succeed(msg)));
}

/**
 * Fire a message when the mouse leaves the element.
 *
 * ```gleam
 * el.el([events.on_mouse_leave(HoverEnded)], hoverable_element)
 * ```
 */
export function on_mouse_leave(msg) {
  return new $model.Attr($event.on("mouseleave", succeed(msg)));
}

/**
 * Fire a message when the mouse moves over the element.
 *
 * ```gleam
 * el.el([events.on_mouse_move(MouseMoved)], tracking_element)
 * ```
 */
export function on_mouse_move(msg) {
  return new $model.Attr($event.on("mousemove", succeed(msg)));
}

/**
 * Fire a message when the element receives focus.
 *
 * ```gleam
 * import lustre/stylish/events
 * 
 * el.el([events.on_focus(InputFocused)], input_element)
 * ```
 */
export function on_focus(msg) {
  return new $model.Attr($event.on_focus(msg));
}

/**
 * Fire a message when the element loses focus.
 *
 * Note: In elm-ui, this function is called `onLoseFocus`, but we use `on_lose_focus`
 * to match Gleam naming conventions.
 *
 * ```gleam
 * el.el([events.on_lose_focus(InputBlurred)], input_element)
 * ```
 */
export function on_lose_focus(msg) {
  return new $model.Attr($event.on_blur(msg));
}
