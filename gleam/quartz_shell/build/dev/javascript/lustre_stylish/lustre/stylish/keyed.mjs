import * as $list from "../../../gleam_stdlib/gleam/list.mjs";
import { toList } from "../../gleam.mjs";
import * as $stylish from "../../lustre/stylish.mjs";
import * as $classes from "../../lustre/stylish/internal/classes.mjs";
import * as $flag from "../../lustre/stylish/internal/flag.mjs";
import * as $model from "../../lustre/stylish/internal/model.mjs";

/**
 * A keyed element that wraps a single child.
 *
 * ```gleam
 * keyed.el([], #("item-1", child_element))
 * ```
 */
export function el(attrs, child) {
  return $model.element(
    new $model.AsEl(),
    $model.div(),
    $list.flatten(
      toList([
        toList([
          new $model.Width(new $model.Content()),
          new $model.Height(new $model.Content()),
          new $model.Class($flag.none, $classes.single),
        ]),
        attrs,
      ]),
    ),
    new $model.Keyed(toList([child])),
  );
}

/**
 * A keyed row that lays out children horizontally.
 *
 * ```gleam
 * let items = [
 *   #("a", el.text("First")),
 *   #("b", el.text("Second")),
 *   #("c", el.text("Third")),
 * ]
 * keyed.row([el.spacing(10)], items)
 * ```
 */
export function row(attrs, children) {
  return $model.element(
    new $model.AsRow(),
    $model.div(),
    $list.flatten(
      toList([
        toList([
          new $model.Width(new $model.Content()),
          new $model.Height(new $model.Content()),
          new $model.Class(
            $flag.none,
            ($classes.content_left + " ") + $classes.content_center_y,
          ),
        ]),
        attrs,
      ]),
    ),
    new $model.Keyed(children),
  );
}

/**
 * A keyed column that lays out children vertically.
 *
 * ```gleam
 * let items = list.index_map(todos, fn(todo, idx) {
 *   #(int.to_string(idx), todo_view(todo))
 * })
 * keyed.column([el.spacing(5)], items)
 * ```
 */
export function column(attrs, children) {
  return $model.element(
    new $model.AsColumn(),
    $model.div(),
    $list.flatten(
      toList([
        toList([
          new $model.Width(new $model.Content()),
          new $model.Height(new $model.Content()),
          new $model.Class(
            $flag.none,
            ($classes.content_top + " ") + $classes.content_left,
          ),
        ]),
        attrs,
      ]),
    ),
    new $model.Keyed(children),
  );
}
