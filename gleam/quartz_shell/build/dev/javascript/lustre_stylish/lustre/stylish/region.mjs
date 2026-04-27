import * as $attribute from "../../../lustre/lustre/attribute.mjs";
import * as $stylish from "../../lustre/stylish.mjs";
import * as $model from "../../lustre/stylish/internal/model.mjs";

/**
 * Mark this element as the main content of the page.
 *
 * ```gleam
 * el.column([region.main_content], main_page_content)
 * ```
 */
export const main_content = /* @__PURE__ */ new $model.Describe(
  /* @__PURE__ */ new $model.Main(),
);

/**
 * Mark this element as a navigation region.
 *
 * ```gleam
 * el.row([region.navigation], navigation_links)
 * ```
 */
export const navigation = /* @__PURE__ */ new $model.Describe(
  /* @__PURE__ */ new $model.Navigation(),
);

/**
 * Mark this element as complementary/aside content.
 *
 * ```gleam
 * el.column([region.aside], sidebar_content)
 * ```
 */
export const aside = /* @__PURE__ */ new $model.Describe(
  /* @__PURE__ */ new $model.Complementary(),
);

/**
 * Mark this element as footer content.
 *
 * ```gleam
 * el.row([region.footer], footer_links)
 * ```
 */
export const footer = /* @__PURE__ */ new $model.Describe(
  /* @__PURE__ */ new $model.ContentInfo(),
);

/**
 * Screen readers will announce changes to this element.
 *
 * Useful for status messages that update dynamically.
 *
 * ```gleam
 * el.el([region.announce], el.text(status_message))
 * ```
 */
export const announce = /* @__PURE__ */ new $model.Describe(
  /* @__PURE__ */ new $model.LivePolite(),
);

/**
 * Screen readers will interrupt and announce changes urgently.
 *
 * Use sparingly for critical alerts.
 *
 * ```gleam
 * el.el([region.announce_urgently], el.text(error_message))
 * ```
 */
export const announce_urgently = /* @__PURE__ */ new $model.Describe(
  /* @__PURE__ */ new $model.LiveAssertive(),
);

/**
 * Mark this element as a heading at the specified level (1-6).
 *
 * This will wrap the content in an appropriate heading tag when possible.
 *
 * ```gleam
 * el.el([region.heading(1)], el.text("Page Title"))
 * el.el([region.heading(2)], el.text("Section"))
 * ```
 */
export function heading(level) {
  return new $model.Describe(new $model.Heading(level));
}

/**
 * Add an aria-label description to this element.
 *
 * ```gleam
 * import lustre/attribute
 * 
 * el.el([region.description("Close dialog")], close_button)
 * ```
 */
export function description(label) {
  return new $model.Attr($attribute.attribute("aria-label", label));
}
