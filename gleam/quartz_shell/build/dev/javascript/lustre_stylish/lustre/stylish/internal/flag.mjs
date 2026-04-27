import * as $int from "../../../../gleam_stdlib/gleam/int.mjs";

/**
 * Empty field with no flags set
 */
export const none = 0;

/**
 * Transparency/opacity has been set (bit 0)
 */
export const transparency = 1;

/**
 * Padding has been set (bit 2)
 */
export const padding = 4;

/**
 * Spacing has been set (bit 3)
 */
export const spacing = 8;

/**
 * Font size has been set (bit 4)
 */
export const font_size = 16;

/**
 * Font family has been set (bit 5)
 */
export const font_family = 32;

/**
 * Width has been set (bit 6)
 */
export const width = 64;

/**
 * Height has been set (bit 7)
 */
export const height = 128;

/**
 * Background color has been set (bit 8)
 */
export const bg_color = 256;

/**
 * Background image has been set (bit 9)
 */
export const bg_image = 512;

/**
 * Background gradient has been set (bit 10)
 */
export const bg_gradient = 1024;

/**
 * Border style has been set (bit 11)
 */
export const border_style = 2048;

/**
 * Font alignment has been set (bit 12)
 */
export const font_alignment = 4096;

/**
 * Font weight has been set (bit 13)
 */
export const font_weight = 8192;

/**
 * Font color has been set (bit 14)
 */
export const font_color = 16_384;

/**
 * Word spacing has been set (bit 15)
 */
export const word_spacing = 32_768;

/**
 * Letter spacing has been set (bit 16)
 */
export const letter_spacing = 65_536;

/**
 * Border radius has been set (bit 17)
 */
export const border_round = 131_072;

/**
 * Text shadows have been set (bit 18)
 */
export const txt_shadows = 262_144;

/**
 * Box shadows have been set (bit 19)
 */
export const shadows = 524_288;

/**
 * Overflow has been set (bit 20)
 */
export const overflow = 1_048_576;

/**
 * Cursor has been set (bit 21)
 */
export const cursor = 2_097_152;

/**
 * Scale transform has been set (bit 23)
 */
export const scale = 8_388_608;

/**
 * Rotate transform has been set (bit 24)
 */
export const rotate = 16_777_216;

/**
 * Move X transform has been set (bit 25)
 */
export const move_x = 33_554_432;

/**
 * Move Y transform has been set (bit 26)
 */
export const move_y = 67_108_864;

/**
 * Border width has been set (bit 27)
 */
export const border_width = 134_217_728;

/**
 * Border color has been set (bit 28)
 */
export const border_color = 268_435_456;

/**
 * Y-axis alignment has been set (bit 29)
 */
export const y_align = 536_870_912;

/**
 * X-axis alignment has been set (bit 30)
 */
export const x_align = 1_073_741_824;

/**
 * Focus pseudo-class has been set (bit 31)
 */
export const focus = 2_147_483_648;

/**
 * Active pseudo-class has been set (bit 32)
 */
export const active = 4_294_967_296;

/**
 * Hover pseudo-class has been set (bit 33)
 */
export const hover = 8_589_934_592;

/**
 * Grid template has been set (bit 34)
 */
export const grid_template = 17_179_869_184;

/**
 * Grid position has been set (bit 35)
 */
export const grid_position = 34_359_738_368;

/**
 * Height is set to content-sized (bit 36)
 */
export const height_content = 68_719_476_736;

/**
 * Height is set to fill (bit 37)
 */
export const height_fill = 137_438_953_472;

/**
 * Width is set to content-sized (bit 38)
 */
export const width_content = 274_877_906_944;

/**
 * Width is set to fill (bit 39)
 */
export const width_fill = 549_755_813_888;

/**
 * Element is aligned to the right (bit 40)
 */
export const align_right = 1_099_511_627_776;

/**
 * Element is aligned to the bottom (bit 41)
 */
export const align_bottom = 2_199_023_255_552;

/**
 * Element is centered horizontally (bit 42)
 */
export const center_x = 4_398_046_511_104;

/**
 * Element is centered vertically (bit 43)
 */
export const center_y = 8_796_093_022_208;

/**
 * Width has min/max constraints (bit 44)
 */
export const width_between = 17_592_186_044_416;

/**
 * Height has min/max constraints (bit 45)
 */
export const height_between = 35_184_372_088_832;

/**
 * Element has behind content (bit 46)
 */
export const behind = 70_368_744_177_664;

/**
 * Height is set to textarea content (bit 47)
 */
export const height_text_area_content = 140_737_488_355_328;

/**
 * Font variant has been set (bit 48)
 */
export const font_variant = 281_474_976_710_656;

function log_base_2(n) {
  if (n === 0) {
    return n;
  } else {
    let shifted = $int.bitwise_shift_right(n, 1);
    if (shifted === 0) {
      return shifted;
    } else {
      return 1 + log_base_2(shifted);
    }
  }
}

/**
 * Get the bit position of a flag (for debugging)
 */
export function value(flag) {
  return log_base_2(flag);
}

/**
 * Check if a flag is present in a field
 */
export function present(flag, field) {
  return $int.bitwise_and(flag, field) === flag;
}

/**
 * Add a flag to a field
 */
export function add(flag, field) {
  return $int.bitwise_or(flag, field);
}

/**
 * Merge two fields together
 */
export function merge(field1, field2) {
  return $int.bitwise_or(field1, field2);
}

/**
 * Create a flag from a bit index (0-52)
 * This shifts 1 left by the given number of positions
 */
export function flag(i) {
  return $int.bitwise_shift_left(1, i);
}
