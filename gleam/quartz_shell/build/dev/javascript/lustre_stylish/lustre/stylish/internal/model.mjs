import * as $float from "../../../../gleam_stdlib/gleam/float.mjs";
import * as $int from "../../../../gleam_stdlib/gleam/int.mjs";
import * as $list from "../../../../gleam_stdlib/gleam/list.mjs";
import * as $option from "../../../../gleam_stdlib/gleam/option.mjs";
import * as $set from "../../../../gleam_stdlib/gleam/set.mjs";
import * as $string from "../../../../gleam_stdlib/gleam/string.mjs";
import * as $attribute from "../../../../lustre/lustre/attribute.mjs";
import * as $element from "../../../../lustre/lustre/element.mjs";
import {
  toList,
  Empty as $Empty,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "../../../gleam.mjs";
import * as $classes from "../../../lustre/stylish/internal/classes.mjs";
import * as $flag from "../../../lustre/stylish/internal/flag.mjs";
import * as $style from "../../../lustre/stylish/internal/style.mjs";

export class Unstyled extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Element$Unstyled = ($0) => new Unstyled($0);
export const Element$isUnstyled = (value) => value instanceof Unstyled;
export const Element$Unstyled$0 = (value) => value[0];

export class Styled extends $CustomType {
  constructor(styles, html) {
    super();
    this.styles = styles;
    this.html = html;
  }
}
export const Element$Styled = (styles, html) => new Styled(styles, html);
export const Element$isStyled = (value) => value instanceof Styled;
export const Element$Styled$styles = (value) => value.styles;
export const Element$Styled$0 = (value) => value.styles;
export const Element$Styled$html = (value) => value.html;
export const Element$Styled$1 = (value) => value.html;

export class Text extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Element$Text = ($0) => new Text($0);
export const Element$isText = (value) => value instanceof Text;
export const Element$Text$0 = (value) => value[0];

export class Empty extends $CustomType {}
export const Element$Empty = () => new Empty();
export const Element$isEmpty = (value) => value instanceof Empty;

/**
 * No stylesheet embedding (used for nested elements)
 */
export class NoStyleSheet extends $CustomType {}
export const EmbedStyle$NoStyleSheet = () => new NoStyleSheet();
export const EmbedStyle$isNoStyleSheet = (value) =>
  value instanceof NoStyleSheet;

/**
 * Embed both static and dynamic stylesheets (used for root element)
 */
export class StaticRootAndDynamic extends $CustomType {
  constructor(options, styles) {
    super();
    this.options = options;
    this.styles = styles;
  }
}
export const EmbedStyle$StaticRootAndDynamic = (options, styles) =>
  new StaticRootAndDynamic(options, styles);
export const EmbedStyle$isStaticRootAndDynamic = (value) =>
  value instanceof StaticRootAndDynamic;
export const EmbedStyle$StaticRootAndDynamic$options = (value) => value.options;
export const EmbedStyle$StaticRootAndDynamic$0 = (value) => value.options;
export const EmbedStyle$StaticRootAndDynamic$styles = (value) => value.styles;
export const EmbedStyle$StaticRootAndDynamic$1 = (value) => value.styles;

/**
 * Embed only dynamic stylesheet (used when static is already present)
 */
export class OnlyDynamic extends $CustomType {
  constructor(options, styles) {
    super();
    this.options = options;
    this.styles = styles;
  }
}
export const EmbedStyle$OnlyDynamic = (options, styles) =>
  new OnlyDynamic(options, styles);
export const EmbedStyle$isOnlyDynamic = (value) => value instanceof OnlyDynamic;
export const EmbedStyle$OnlyDynamic$options = (value) => value.options;
export const EmbedStyle$OnlyDynamic$0 = (value) => value.options;
export const EmbedStyle$OnlyDynamic$styles = (value) => value.styles;
export const EmbedStyle$OnlyDynamic$1 = (value) => value.styles;

export class AsRow extends $CustomType {}
export const LayoutContext$AsRow = () => new AsRow();
export const LayoutContext$isAsRow = (value) => value instanceof AsRow;

export class AsColumn extends $CustomType {}
export const LayoutContext$AsColumn = () => new AsColumn();
export const LayoutContext$isAsColumn = (value) => value instanceof AsColumn;

export class AsEl extends $CustomType {}
export const LayoutContext$AsEl = () => new AsEl();
export const LayoutContext$isAsEl = (value) => value instanceof AsEl;

export class AsGrid extends $CustomType {}
export const LayoutContext$AsGrid = () => new AsGrid();
export const LayoutContext$isAsGrid = (value) => value instanceof AsGrid;

export class AsParagraph extends $CustomType {}
export const LayoutContext$AsParagraph = () => new AsParagraph();
export const LayoutContext$isAsParagraph = (value) =>
  value instanceof AsParagraph;

export class AsTextColumn extends $CustomType {}
export const LayoutContext$AsTextColumn = () => new AsTextColumn();
export const LayoutContext$isAsTextColumn = (value) =>
  value instanceof AsTextColumn;

/**
 * No attribute
 */
export class NoAttribute extends $CustomType {}
export const Attribute$NoAttribute = () => new NoAttribute();
export const Attribute$isNoAttribute = (value) => value instanceof NoAttribute;

/**
 * Raw Lustre attribute
 */
export class Attr extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Attribute$Attr = ($0) => new Attr($0);
export const Attribute$isAttr = (value) => value instanceof Attr;
export const Attribute$Attr$0 = (value) => value[0];

/**
 * ARIA/accessibility description
 */
export class Describe extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Attribute$Describe = ($0) => new Describe($0);
export const Attribute$isDescribe = (value) => value instanceof Describe;
export const Attribute$Describe$0 = (value) => value[0];

/**
 * CSS class with flag for deduplication
 */
export class Class extends $CustomType {
  constructor(flag, class$) {
    super();
    this.flag = flag;
    this.class = class$;
  }
}
export const Attribute$Class = (flag, class$) => new Class(flag, class$);
export const Attribute$isClass = (value) => value instanceof Class;
export const Attribute$Class$flag = (value) => value.flag;
export const Attribute$Class$0 = (value) => value.flag;
export const Attribute$Class$class = (value) => value.class;
export const Attribute$Class$1 = (value) => value.class;

/**
 * Style with flag for deduplication
 */
export class StyleClass extends $CustomType {
  constructor(flag, style) {
    super();
    this.flag = flag;
    this.style = style;
  }
}
export const Attribute$StyleClass = (flag, style) =>
  new StyleClass(flag, style);
export const Attribute$isStyleClass = (value) => value instanceof StyleClass;
export const Attribute$StyleClass$flag = (value) => value.flag;
export const Attribute$StyleClass$0 = (value) => value.flag;
export const Attribute$StyleClass$style = (value) => value.style;
export const Attribute$StyleClass$1 = (value) => value.style;

/**
 * Vertical alignment
 */
export class AlignY extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Attribute$AlignY = ($0) => new AlignY($0);
export const Attribute$isAlignY = (value) => value instanceof AlignY;
export const Attribute$AlignY$0 = (value) => value[0];

/**
 * Horizontal alignment
 */
export class AlignX extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Attribute$AlignX = ($0) => new AlignX($0);
export const Attribute$isAlignX = (value) => value instanceof AlignX;
export const Attribute$AlignX$0 = (value) => value[0];

/**
 * Width sizing
 */
export class Width extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Attribute$Width = ($0) => new Width($0);
export const Attribute$isWidth = (value) => value instanceof Width;
export const Attribute$Width$0 = (value) => value[0];

/**
 * Height sizing
 */
export class Height extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Attribute$Height = ($0) => new Height($0);
export const Attribute$isHeight = (value) => value instanceof Height;
export const Attribute$Height$0 = (value) => value[0];

/**
 * Nearby positioned element
 */
export class Nearby extends $CustomType {
  constructor(location, element) {
    super();
    this.location = location;
    this.element = element;
  }
}
export const Attribute$Nearby = (location, element) =>
  new Nearby(location, element);
export const Attribute$isNearby = (value) => value instanceof Nearby;
export const Attribute$Nearby$location = (value) => value.location;
export const Attribute$Nearby$0 = (value) => value.location;
export const Attribute$Nearby$element = (value) => value.element;
export const Attribute$Nearby$1 = (value) => value.element;

/**
 * Transform component (move, rotate, scale)
 */
export class TransformComponent extends $CustomType {
  constructor(flag, component) {
    super();
    this.flag = flag;
    this.component = component;
  }
}
export const Attribute$TransformComponent = (flag, component) =>
  new TransformComponent(flag, component);
export const Attribute$isTransformComponent = (value) =>
  value instanceof TransformComponent;
export const Attribute$TransformComponent$flag = (value) => value.flag;
export const Attribute$TransformComponent$0 = (value) => value.flag;
export const Attribute$TransformComponent$component = (value) =>
  value.component;
export const Attribute$TransformComponent$1 = (value) => value.component;

/**
 * Generic style with selector and properties
 */
export class Style extends $CustomType {
  constructor(selector, properties) {
    super();
    this.selector = selector;
    this.properties = properties;
  }
}
export const Style$Style = (selector, properties) =>
  new Style(selector, properties);
export const Style$isStyle = (value) => value instanceof Style;
export const Style$Style$selector = (value) => value.selector;
export const Style$Style$0 = (value) => value.selector;
export const Style$Style$properties = (value) => value.properties;
export const Style$Style$1 = (value) => value.properties;

/**
 * Font family style
 */
export class FontFamily extends $CustomType {
  constructor(class$, fonts) {
    super();
    this.class = class$;
    this.fonts = fonts;
  }
}
export const Style$FontFamily = (class$, fonts) =>
  new FontFamily(class$, fonts);
export const Style$isFontFamily = (value) => value instanceof FontFamily;
export const Style$FontFamily$class = (value) => value.class;
export const Style$FontFamily$0 = (value) => value.class;
export const Style$FontFamily$fonts = (value) => value.fonts;
export const Style$FontFamily$1 = (value) => value.fonts;

/**
 * Font size style
 */
export class FontSize extends $CustomType {
  constructor(size) {
    super();
    this.size = size;
  }
}
export const Style$FontSize = (size) => new FontSize(size);
export const Style$isFontSize = (value) => value instanceof FontSize;
export const Style$FontSize$size = (value) => value.size;
export const Style$FontSize$0 = (value) => value.size;

/**
 * Single property style (classname, property, value)
 */
export class Single extends $CustomType {
  constructor(class$, property, value) {
    super();
    this.class = class$;
    this.property = property;
    this.value = value;
  }
}
export const Style$Single = (class$, property, value) =>
  new Single(class$, property, value);
export const Style$isSingle = (value) => value instanceof Single;
export const Style$Single$class = (value) => value.class;
export const Style$Single$0 = (value) => value.class;
export const Style$Single$property = (value) => value.property;
export const Style$Single$1 = (value) => value.property;
export const Style$Single$value = (value) => value.value;
export const Style$Single$2 = (value) => value.value;

/**
 * Colored style (classname, property, color)
 */
export class Colored extends $CustomType {
  constructor(class$, property, color) {
    super();
    this.class = class$;
    this.property = property;
    this.color = color;
  }
}
export const Style$Colored = (class$, property, color) =>
  new Colored(class$, property, color);
export const Style$isColored = (value) => value instanceof Colored;
export const Style$Colored$class = (value) => value.class;
export const Style$Colored$0 = (value) => value.class;
export const Style$Colored$property = (value) => value.property;
export const Style$Colored$1 = (value) => value.property;
export const Style$Colored$color = (value) => value.color;
export const Style$Colored$2 = (value) => value.color;

/**
 * Spacing style (classname, x, y)
 */
export class SpacingStyle extends $CustomType {
  constructor(class$, x, y) {
    super();
    this.class = class$;
    this.x = x;
    this.y = y;
  }
}
export const Style$SpacingStyle = (class$, x, y) =>
  new SpacingStyle(class$, x, y);
export const Style$isSpacingStyle = (value) => value instanceof SpacingStyle;
export const Style$SpacingStyle$class = (value) => value.class;
export const Style$SpacingStyle$0 = (value) => value.class;
export const Style$SpacingStyle$x = (value) => value.x;
export const Style$SpacingStyle$1 = (value) => value.x;
export const Style$SpacingStyle$y = (value) => value.y;
export const Style$SpacingStyle$2 = (value) => value.y;

/**
 * Border width style (classname, top, right, bottom, left)
 */
export class BorderWidth extends $CustomType {
  constructor(class$, top, right, bottom, left) {
    super();
    this.class = class$;
    this.top = top;
    this.right = right;
    this.bottom = bottom;
    this.left = left;
  }
}
export const Style$BorderWidth = (class$, top, right, bottom, left) =>
  new BorderWidth(class$, top, right, bottom, left);
export const Style$isBorderWidth = (value) => value instanceof BorderWidth;
export const Style$BorderWidth$class = (value) => value.class;
export const Style$BorderWidth$0 = (value) => value.class;
export const Style$BorderWidth$top = (value) => value.top;
export const Style$BorderWidth$1 = (value) => value.top;
export const Style$BorderWidth$right = (value) => value.right;
export const Style$BorderWidth$2 = (value) => value.right;
export const Style$BorderWidth$bottom = (value) => value.bottom;
export const Style$BorderWidth$3 = (value) => value.bottom;
export const Style$BorderWidth$left = (value) => value.left;
export const Style$BorderWidth$4 = (value) => value.left;

/**
 * Padding style (classname, top, right, bottom, left)
 */
export class PaddingStyle extends $CustomType {
  constructor(class$, top, right, bottom, left) {
    super();
    this.class = class$;
    this.top = top;
    this.right = right;
    this.bottom = bottom;
    this.left = left;
  }
}
export const Style$PaddingStyle = (class$, top, right, bottom, left) =>
  new PaddingStyle(class$, top, right, bottom, left);
export const Style$isPaddingStyle = (value) => value instanceof PaddingStyle;
export const Style$PaddingStyle$class = (value) => value.class;
export const Style$PaddingStyle$0 = (value) => value.class;
export const Style$PaddingStyle$top = (value) => value.top;
export const Style$PaddingStyle$1 = (value) => value.top;
export const Style$PaddingStyle$right = (value) => value.right;
export const Style$PaddingStyle$2 = (value) => value.right;
export const Style$PaddingStyle$bottom = (value) => value.bottom;
export const Style$PaddingStyle$3 = (value) => value.bottom;
export const Style$PaddingStyle$left = (value) => value.left;
export const Style$PaddingStyle$4 = (value) => value.left;

/**
 * Grid template style
 */
export class GridTemplateStyle extends $CustomType {
  constructor(spacing, columns, rows) {
    super();
    this.spacing = spacing;
    this.columns = columns;
    this.rows = rows;
  }
}
export const Style$GridTemplateStyle = (spacing, columns, rows) =>
  new GridTemplateStyle(spacing, columns, rows);
export const Style$isGridTemplateStyle = (value) =>
  value instanceof GridTemplateStyle;
export const Style$GridTemplateStyle$spacing = (value) => value.spacing;
export const Style$GridTemplateStyle$0 = (value) => value.spacing;
export const Style$GridTemplateStyle$columns = (value) => value.columns;
export const Style$GridTemplateStyle$1 = (value) => value.columns;
export const Style$GridTemplateStyle$rows = (value) => value.rows;
export const Style$GridTemplateStyle$2 = (value) => value.rows;

/**
 * Grid position style
 */
export class GridPosition extends $CustomType {
  constructor(row, col, width, height) {
    super();
    this.row = row;
    this.col = col;
    this.width = width;
    this.height = height;
  }
}
export const Style$GridPosition = (row, col, width, height) =>
  new GridPosition(row, col, width, height);
export const Style$isGridPosition = (value) => value instanceof GridPosition;
export const Style$GridPosition$row = (value) => value.row;
export const Style$GridPosition$0 = (value) => value.row;
export const Style$GridPosition$col = (value) => value.col;
export const Style$GridPosition$1 = (value) => value.col;
export const Style$GridPosition$width = (value) => value.width;
export const Style$GridPosition$2 = (value) => value.width;
export const Style$GridPosition$height = (value) => value.height;
export const Style$GridPosition$3 = (value) => value.height;

/**
 * Transform style
 */
export class Transform extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Style$Transform = ($0) => new Transform($0);
export const Style$isTransform = (value) => value instanceof Transform;
export const Style$Transform$0 = (value) => value[0];

/**
 * Pseudo-selector style (hover, focus, active)
 */
export class PseudoSelector extends $CustomType {
  constructor(pseudo, styles) {
    super();
    this.pseudo = pseudo;
    this.styles = styles;
  }
}
export const Style$PseudoSelector = (pseudo, styles) =>
  new PseudoSelector(pseudo, styles);
export const Style$isPseudoSelector = (value) =>
  value instanceof PseudoSelector;
export const Style$PseudoSelector$pseudo = (value) => value.pseudo;
export const Style$PseudoSelector$0 = (value) => value.pseudo;
export const Style$PseudoSelector$styles = (value) => value.styles;
export const Style$PseudoSelector$1 = (value) => value.styles;

/**
 * Transparency/opacity style
 */
export class Transparency extends $CustomType {
  constructor(class$, opacity) {
    super();
    this.class = class$;
    this.opacity = opacity;
  }
}
export const Style$Transparency = (class$, opacity) =>
  new Transparency(class$, opacity);
export const Style$isTransparency = (value) => value instanceof Transparency;
export const Style$Transparency$class = (value) => value.class;
export const Style$Transparency$0 = (value) => value.class;
export const Style$Transparency$opacity = (value) => value.opacity;
export const Style$Transparency$1 = (value) => value.opacity;

/**
 * Box shadows style (classname, shadow-string)
 */
export class Shadows extends $CustomType {
  constructor(class$, shadow) {
    super();
    this.class = class$;
    this.shadow = shadow;
  }
}
export const Style$Shadows = (class$, shadow) => new Shadows(class$, shadow);
export const Style$isShadows = (value) => value instanceof Shadows;
export const Style$Shadows$class = (value) => value.class;
export const Style$Shadows$0 = (value) => value.class;
export const Style$Shadows$shadow = (value) => value.shadow;
export const Style$Shadows$1 = (value) => value.shadow;

export class Property extends $CustomType {
  constructor(name, value) {
    super();
    this.name = name;
    this.value = value;
  }
}
export const Property$Property = (name, value) => new Property(name, value);
export const Property$isProperty = (value) => value instanceof Property;
export const Property$Property$name = (value) => value.name;
export const Property$Property$0 = (value) => value.name;
export const Property$Property$value = (value) => value.value;
export const Property$Property$1 = (value) => value.value;

export class Unaligned extends $CustomType {}
export const Aligned$Unaligned = () => new Unaligned();
export const Aligned$isUnaligned = (value) => value instanceof Unaligned;

export class Aligned extends $CustomType {
  constructor(h_align, v_align) {
    super();
    this.h_align = h_align;
    this.v_align = v_align;
  }
}
export const Aligned$Aligned = (h_align, v_align) =>
  new Aligned(h_align, v_align);
export const Aligned$isAligned = (value) => value instanceof Aligned;
export const Aligned$Aligned$h_align = (value) => value.h_align;
export const Aligned$Aligned$0 = (value) => value.h_align;
export const Aligned$Aligned$v_align = (value) => value.v_align;
export const Aligned$Aligned$1 = (value) => value.v_align;

export class Left extends $CustomType {}
export const HAlign$Left = () => new Left();
export const HAlign$isLeft = (value) => value instanceof Left;

export class CenterX extends $CustomType {}
export const HAlign$CenterX = () => new CenterX();
export const HAlign$isCenterX = (value) => value instanceof CenterX;

export class Right extends $CustomType {}
export const HAlign$Right = () => new Right();
export const HAlign$isRight = (value) => value instanceof Right;

export class Top extends $CustomType {}
export const VAlign$Top = () => new Top();
export const VAlign$isTop = (value) => value instanceof Top;

export class CenterY extends $CustomType {}
export const VAlign$CenterY = () => new CenterY();
export const VAlign$isCenterY = (value) => value instanceof CenterY;

export class Bottom extends $CustomType {}
export const VAlign$Bottom = () => new Bottom();
export const VAlign$isBottom = (value) => value instanceof Bottom;

/**
 * Fixed pixel size
 */
export class Px extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Length$Px = ($0) => new Px($0);
export const Length$isPx = (value) => value instanceof Px;
export const Length$Px$0 = (value) => value[0];

/**
 * Size to content
 */
export class Content extends $CustomType {}
export const Length$Content = () => new Content();
export const Length$isContent = (value) => value instanceof Content;

/**
 * Fill available space (with optional portion for proportional sizing)
 */
export class Fill extends $CustomType {
  constructor(portion) {
    super();
    this.portion = portion;
  }
}
export const Length$Fill = (portion) => new Fill(portion);
export const Length$isFill = (value) => value instanceof Fill;
export const Length$Fill$portion = (value) => value.portion;
export const Length$Fill$0 = (value) => value.portion;

/**
 * Minimum size constraint
 */
export class Min extends $CustomType {
  constructor(min, length) {
    super();
    this.min = min;
    this.length = length;
  }
}
export const Length$Min = (min, length) => new Min(min, length);
export const Length$isMin = (value) => value instanceof Min;
export const Length$Min$min = (value) => value.min;
export const Length$Min$0 = (value) => value.min;
export const Length$Min$length = (value) => value.length;
export const Length$Min$1 = (value) => value.length;

/**
 * Maximum size constraint
 */
export class Max extends $CustomType {
  constructor(max, length) {
    super();
    this.max = max;
    this.length = length;
  }
}
export const Length$Max = (max, length) => new Max(max, length);
export const Length$isMax = (value) => value instanceof Max;
export const Length$Max$max = (value) => value.max;
export const Length$Max$0 = (value) => value.max;
export const Length$Max$length = (value) => value.length;
export const Length$Max$1 = (value) => value.length;

export class Rgba extends $CustomType {
  constructor(red, green, blue, alpha) {
    super();
    this.red = red;
    this.green = green;
    this.blue = blue;
    this.alpha = alpha;
  }
}
export const Color$Rgba = (red, green, blue, alpha) =>
  new Rgba(red, green, blue, alpha);
export const Color$isRgba = (value) => value instanceof Rgba;
export const Color$Rgba$red = (value) => value.red;
export const Color$Rgba$0 = (value) => value.red;
export const Color$Rgba$green = (value) => value.green;
export const Color$Rgba$1 = (value) => value.green;
export const Color$Rgba$blue = (value) => value.blue;
export const Color$Rgba$2 = (value) => value.blue;
export const Color$Rgba$alpha = (value) => value.alpha;
export const Color$Rgba$3 = (value) => value.alpha;

/**
 * No transformation
 */
export class Untransformed extends $CustomType {}
export const Transformation$Untransformed = () => new Untransformed();
export const Transformation$isUntransformed = (value) =>
  value instanceof Untransformed;

/**
 * Simple translation
 */
export class Moved extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Transformation$Moved = ($0) => new Moved($0);
export const Transformation$isMoved = (value) => value instanceof Moved;
export const Transformation$Moved$0 = (value) => value[0];

/**
 * Full transformation (translate, scale, rotate-origin, angle)
 */
export class FullTransform extends $CustomType {
  constructor(translate, scale, origin, angle) {
    super();
    this.translate = translate;
    this.scale = scale;
    this.origin = origin;
    this.angle = angle;
  }
}
export const Transformation$FullTransform = (translate, scale, origin, angle) =>
  new FullTransform(translate, scale, origin, angle);
export const Transformation$isFullTransform = (value) =>
  value instanceof FullTransform;
export const Transformation$FullTransform$translate = (value) =>
  value.translate;
export const Transformation$FullTransform$0 = (value) => value.translate;
export const Transformation$FullTransform$scale = (value) => value.scale;
export const Transformation$FullTransform$1 = (value) => value.scale;
export const Transformation$FullTransform$origin = (value) => value.origin;
export const Transformation$FullTransform$2 = (value) => value.origin;
export const Transformation$FullTransform$angle = (value) => value.angle;
export const Transformation$FullTransform$3 = (value) => value.angle;

export class MoveX extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const TransformComponent$MoveX = ($0) => new MoveX($0);
export const TransformComponent$isMoveX = (value) => value instanceof MoveX;
export const TransformComponent$MoveX$0 = (value) => value[0];

export class MoveY extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const TransformComponent$MoveY = ($0) => new MoveY($0);
export const TransformComponent$isMoveY = (value) => value instanceof MoveY;
export const TransformComponent$MoveY$0 = (value) => value[0];

export class MoveZ extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const TransformComponent$MoveZ = ($0) => new MoveZ($0);
export const TransformComponent$isMoveZ = (value) => value instanceof MoveZ;
export const TransformComponent$MoveZ$0 = (value) => value[0];

export class MoveXYZ extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const TransformComponent$MoveXYZ = ($0) => new MoveXYZ($0);
export const TransformComponent$isMoveXYZ = (value) => value instanceof MoveXYZ;
export const TransformComponent$MoveXYZ$0 = (value) => value[0];

export class Rotate extends $CustomType {
  constructor(origin, angle) {
    super();
    this.origin = origin;
    this.angle = angle;
  }
}
export const TransformComponent$Rotate = (origin, angle) =>
  new Rotate(origin, angle);
export const TransformComponent$isRotate = (value) => value instanceof Rotate;
export const TransformComponent$Rotate$origin = (value) => value.origin;
export const TransformComponent$Rotate$0 = (value) => value.origin;
export const TransformComponent$Rotate$angle = (value) => value.angle;
export const TransformComponent$Rotate$1 = (value) => value.angle;

export class Scale extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const TransformComponent$Scale = ($0) => new Scale($0);
export const TransformComponent$isScale = (value) => value instanceof Scale;
export const TransformComponent$Scale$0 = (value) => value[0];

export class Adjustment extends $CustomType {
  constructor(capital, lowercase, baseline, descender) {
    super();
    this.capital = capital;
    this.lowercase = lowercase;
    this.baseline = baseline;
    this.descender = descender;
  }
}
export const Adjustment$Adjustment = (capital, lowercase, baseline, descender) =>
  new Adjustment(capital, lowercase, baseline, descender);
export const Adjustment$isAdjustment = (value) => value instanceof Adjustment;
export const Adjustment$Adjustment$capital = (value) => value.capital;
export const Adjustment$Adjustment$0 = (value) => value.capital;
export const Adjustment$Adjustment$lowercase = (value) => value.lowercase;
export const Adjustment$Adjustment$1 = (value) => value.lowercase;
export const Adjustment$Adjustment$baseline = (value) => value.baseline;
export const Adjustment$Adjustment$2 = (value) => value.baseline;
export const Adjustment$Adjustment$descender = (value) => value.descender;
export const Adjustment$Adjustment$3 = (value) => value.descender;

/**
 * Generic serif font
 */
export class Serif extends $CustomType {}
export const Font$Serif = () => new Serif();
export const Font$isSerif = (value) => value instanceof Serif;

/**
 * Generic sans-serif font
 */
export class SansSerif extends $CustomType {}
export const Font$SansSerif = () => new SansSerif();
export const Font$isSansSerif = (value) => value instanceof SansSerif;

/**
 * Generic monospace font
 */
export class Monospace extends $CustomType {}
export const Font$Monospace = () => new Monospace();
export const Font$isMonospace = (value) => value instanceof Monospace;

/**
 * Specific font by name
 */
export class Typeface extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Font$Typeface = ($0) => new Typeface($0);
export const Font$isTypeface = (value) => value instanceof Typeface;
export const Font$Typeface$0 = (value) => value[0];

/**
 * External font with @import URL
 */
export class ImportFont extends $CustomType {
  constructor(name, url) {
    super();
    this.name = name;
    this.url = url;
  }
}
export const Font$ImportFont = (name, url) => new ImportFont(name, url);
export const Font$isImportFont = (value) => value instanceof ImportFont;
export const Font$ImportFont$name = (value) => value.name;
export const Font$ImportFont$0 = (value) => value.name;
export const Font$ImportFont$url = (value) => value.url;
export const Font$ImportFont$1 = (value) => value.url;

/**
 * Font with adjustments and variants
 */
export class FontWith extends $CustomType {
  constructor(name, adjustment, variants) {
    super();
    this.name = name;
    this.adjustment = adjustment;
    this.variants = variants;
  }
}
export const Font$FontWith = (name, adjustment, variants) =>
  new FontWith(name, adjustment, variants);
export const Font$isFontWith = (value) => value instanceof FontWith;
export const Font$FontWith$name = (value) => value.name;
export const Font$FontWith$0 = (value) => value.name;
export const Font$FontWith$adjustment = (value) => value.adjustment;
export const Font$FontWith$1 = (value) => value.adjustment;
export const Font$FontWith$variants = (value) => value.variants;
export const Font$FontWith$2 = (value) => value.variants;

/**
 * Active variant (e.g., "smcp")
 */
export class VariantActive extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Variant$VariantActive = ($0) => new VariantActive($0);
export const Variant$isVariantActive = (value) =>
  value instanceof VariantActive;
export const Variant$VariantActive$0 = (value) => value[0];

/**
 * Disabled variant (e.g., "smcp" 0)
 */
export class VariantOff extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Variant$VariantOff = ($0) => new VariantOff($0);
export const Variant$isVariantOff = (value) => value instanceof VariantOff;
export const Variant$VariantOff$0 = (value) => value[0];

/**
 * Indexed variant (e.g., "salt" 2)
 */
export class VariantIndexed extends $CustomType {
  constructor(name, index) {
    super();
    this.name = name;
    this.index = index;
  }
}
export const Variant$VariantIndexed = (name, index) =>
  new VariantIndexed(name, index);
export const Variant$isVariantIndexed = (value) =>
  value instanceof VariantIndexed;
export const Variant$VariantIndexed$name = (value) => value.name;
export const Variant$VariantIndexed$0 = (value) => value.name;
export const Variant$VariantIndexed$index = (value) => value.index;
export const Variant$VariantIndexed$1 = (value) => value.index;

/**
 * Main content area
 */
export class Main extends $CustomType {}
export const Description$Main = () => new Main();
export const Description$isMain = (value) => value instanceof Main;

/**
 * Navigation region
 */
export class Navigation extends $CustomType {}
export const Description$Navigation = () => new Navigation();
export const Description$isNavigation = (value) => value instanceof Navigation;

/**
 * Footer/content info
 */
export class ContentInfo extends $CustomType {}
export const Description$ContentInfo = () => new ContentInfo();
export const Description$isContentInfo = (value) =>
  value instanceof ContentInfo;

/**
 * Complementary/aside content
 */
export class Complementary extends $CustomType {}
export const Description$Complementary = () => new Complementary();
export const Description$isComplementary = (value) =>
  value instanceof Complementary;

/**
 * Heading level (1-6)
 */
export class Heading extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Description$Heading = ($0) => new Heading($0);
export const Description$isHeading = (value) => value instanceof Heading;
export const Description$Heading$0 = (value) => value[0];

/**
 * ARIA label
 */
export class Label extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Description$Label = ($0) => new Label($0);
export const Description$isLabel = (value) => value instanceof Label;
export const Description$Label$0 = (value) => value[0];

/**
 * Live region (polite)
 */
export class LivePolite extends $CustomType {}
export const Description$LivePolite = () => new LivePolite();
export const Description$isLivePolite = (value) => value instanceof LivePolite;

/**
 * Live region (assertive)
 */
export class LiveAssertive extends $CustomType {}
export const Description$LiveAssertive = () => new LiveAssertive();
export const Description$isLiveAssertive = (value) =>
  value instanceof LiveAssertive;

/**
 * Button role
 */
export class Button extends $CustomType {}
export const Description$Button = () => new Button();
export const Description$isButton = (value) => value instanceof Button;

/**
 * Paragraph
 */
export class Paragraph extends $CustomType {}
export const Description$Paragraph = () => new Paragraph();
export const Description$isParagraph = (value) => value instanceof Paragraph;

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

export class InFront extends $CustomType {}
export const Location$InFront = () => new InFront();
export const Location$isInFront = (value) => value instanceof InFront;

export class Behind extends $CustomType {}
export const Location$Behind = () => new Behind();
export const Location$isBehind = (value) => value instanceof Behind;

export class Focus extends $CustomType {}
export const PseudoClass$Focus = () => new Focus();
export const PseudoClass$isFocus = (value) => value instanceof Focus;

export class Hover extends $CustomType {}
export const PseudoClass$Hover = () => new Hover();
export const PseudoClass$isHover = (value) => value instanceof Hover;

export class Active extends $CustomType {}
export const PseudoClass$Active = () => new Active();
export const PseudoClass$isActive = (value) => value instanceof Active;

export class XAxis extends $CustomType {}
export const Axis$XAxis = () => new XAxis();
export const Axis$isXAxis = (value) => value instanceof XAxis;

export class YAxis extends $CustomType {}
export const Axis$YAxis = () => new YAxis();
export const Axis$isYAxis = (value) => value instanceof YAxis;

export class AllAxis extends $CustomType {}
export const Axis$AllAxis = () => new AllAxis();
export const Axis$isAllAxis = (value) => value instanceof AllAxis;

/**
 * Generic div
 */
export class Generic extends $CustomType {}
export const NodeName$Generic = () => new Generic();
export const NodeName$isGeneric = (value) => value instanceof Generic;

/**
 * Specific node name
 */
export class NodeName extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const NodeName$NodeName = ($0) => new NodeName($0);
export const NodeName$isNodeName = (value) => value instanceof NodeName;
export const NodeName$NodeName$0 = (value) => value[0];

/**
 * Embedded node (outer, inner)
 */
export class Embedded extends $CustomType {
  constructor(outer, inner) {
    super();
    this.outer = outer;
    this.inner = inner;
  }
}
export const NodeName$Embedded = (outer, inner) => new Embedded(outer, inner);
export const NodeName$isEmbedded = (value) => value instanceof Embedded;
export const NodeName$Embedded$outer = (value) => value.outer;
export const NodeName$Embedded$0 = (value) => value.outer;
export const NodeName$Embedded$inner = (value) => value.inner;
export const NodeName$Embedded$1 = (value) => value.inner;

export class Unkeyed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Children$Unkeyed = ($0) => new Unkeyed($0);
export const Children$isUnkeyed = (value) => value instanceof Unkeyed;
export const Children$Unkeyed$0 = (value) => value[0];

export class Keyed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Children$Keyed = ($0) => new Keyed($0);
export const Children$isKeyed = (value) => value instanceof Keyed;
export const Children$Keyed$0 = (value) => value[0];

export class NoNearbyChildren extends $CustomType {}
export const NearbyChildren$NoNearbyChildren = () => new NoNearbyChildren();
export const NearbyChildren$isNoNearbyChildren = (value) =>
  value instanceof NoNearbyChildren;

export class ChildrenBehind extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const NearbyChildren$ChildrenBehind = ($0) => new ChildrenBehind($0);
export const NearbyChildren$isChildrenBehind = (value) =>
  value instanceof ChildrenBehind;
export const NearbyChildren$ChildrenBehind$0 = (value) => value[0];

export class ChildrenInFront extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const NearbyChildren$ChildrenInFront = ($0) => new ChildrenInFront($0);
export const NearbyChildren$isChildrenInFront = (value) =>
  value instanceof ChildrenInFront;
export const NearbyChildren$ChildrenInFront$0 = (value) => value[0];

export class ChildrenBehindAndInFront extends $CustomType {
  constructor(behind, in_front) {
    super();
    this.behind = behind;
    this.in_front = in_front;
  }
}
export const NearbyChildren$ChildrenBehindAndInFront = (behind, in_front) =>
  new ChildrenBehindAndInFront(behind, in_front);
export const NearbyChildren$isChildrenBehindAndInFront = (value) =>
  value instanceof ChildrenBehindAndInFront;
export const NearbyChildren$ChildrenBehindAndInFront$behind = (value) =>
  value.behind;
export const NearbyChildren$ChildrenBehindAndInFront$0 = (value) =>
  value.behind;
export const NearbyChildren$ChildrenBehindAndInFront$in_front = (value) =>
  value.in_front;
export const NearbyChildren$ChildrenBehindAndInFront$1 = (value) =>
  value.in_front;

export class Gathered extends $CustomType {
  constructor(node, attributes, styles, children, has) {
    super();
    this.node = node;
    this.attributes = attributes;
    this.styles = styles;
    this.children = children;
    this.has = has;
  }
}
export const Gathered$Gathered = (node, attributes, styles, children, has) =>
  new Gathered(node, attributes, styles, children, has);
export const Gathered$isGathered = (value) => value instanceof Gathered;
export const Gathered$Gathered$node = (value) => value.node;
export const Gathered$Gathered$0 = (value) => value.node;
export const Gathered$Gathered$attributes = (value) => value.attributes;
export const Gathered$Gathered$1 = (value) => value.attributes;
export const Gathered$Gathered$styles = (value) => value.styles;
export const Gathered$Gathered$2 = (value) => value.styles;
export const Gathered$Gathered$children = (value) => value.children;
export const Gathered$Gathered$3 = (value) => value.children;
export const Gathered$Gathered$has = (value) => value.has;
export const Gathered$Gathered$4 = (value) => value.has;

/**
 * Default mode with static stylesheet
 */
export class Layout extends $CustomType {}
export const RenderMode$Layout = () => new Layout();
export const RenderMode$isLayout = (value) => value instanceof Layout;

/**
 * Disable static stylesheet (dynamic only)
 */
export class NoStaticStyleSheet extends $CustomType {}
export const RenderMode$NoStaticStyleSheet = () => new NoStaticStyleSheet();
export const RenderMode$isNoStaticStyleSheet = (value) =>
  value instanceof NoStaticStyleSheet;

/**
 * Use virtual CSS (elm-ui compatibility mode)
 */
export class WithVirtualCss extends $CustomType {}
export const RenderMode$WithVirtualCss = () => new WithVirtualCss();
export const RenderMode$isWithVirtualCss = (value) =>
  value instanceof WithVirtualCss;

/**
 * No hover styles
 */
export class NoHover extends $CustomType {}
export const HoverSetting$NoHover = () => new NoHover();
export const HoverSetting$isNoHover = (value) => value instanceof NoHover;

/**
 * Allow hover styles (default)
 */
export class AllowHover extends $CustomType {}
export const HoverSetting$AllowHover = () => new AllowHover();
export const HoverSetting$isAllowHover = (value) => value instanceof AllowHover;

/**
 * Force hover styles (for testing)
 */
export class ForceHover extends $CustomType {}
export const HoverSetting$ForceHover = () => new ForceHover();
export const HoverSetting$isForceHover = (value) => value instanceof ForceHover;

export class FocusStyle extends $CustomType {
  constructor(border_color, shadow, background_color) {
    super();
    this.border_color = border_color;
    this.shadow = shadow;
    this.background_color = background_color;
  }
}
export const FocusStyle$FocusStyle = (border_color, shadow, background_color) =>
  new FocusStyle(border_color, shadow, background_color);
export const FocusStyle$isFocusStyle = (value) => value instanceof FocusStyle;
export const FocusStyle$FocusStyle$border_color = (value) => value.border_color;
export const FocusStyle$FocusStyle$0 = (value) => value.border_color;
export const FocusStyle$FocusStyle$shadow = (value) => value.shadow;
export const FocusStyle$FocusStyle$1 = (value) => value.shadow;
export const FocusStyle$FocusStyle$background_color = (value) =>
  value.background_color;
export const FocusStyle$FocusStyle$2 = (value) => value.background_color;

export class Shadow extends $CustomType {
  constructor(color, offset, blur, size) {
    super();
    this.color = color;
    this.offset = offset;
    this.blur = blur;
    this.size = size;
  }
}
export const Shadow$Shadow = (color, offset, blur, size) =>
  new Shadow(color, offset, blur, size);
export const Shadow$isShadow = (value) => value instanceof Shadow;
export const Shadow$Shadow$color = (value) => value.color;
export const Shadow$Shadow$0 = (value) => value.color;
export const Shadow$Shadow$offset = (value) => value.offset;
export const Shadow$Shadow$1 = (value) => value.offset;
export const Shadow$Shadow$blur = (value) => value.blur;
export const Shadow$Shadow$2 = (value) => value.blur;
export const Shadow$Shadow$size = (value) => value.size;
export const Shadow$Shadow$3 = (value) => value.size;

export class HoverOption extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const LayoutOption$HoverOption = ($0) => new HoverOption($0);
export const LayoutOption$isHoverOption = (value) =>
  value instanceof HoverOption;
export const LayoutOption$HoverOption$0 = (value) => value[0];

export class FocusStyleOption extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const LayoutOption$FocusStyleOption = ($0) => new FocusStyleOption($0);
export const LayoutOption$isFocusStyleOption = (value) =>
  value instanceof FocusStyleOption;
export const LayoutOption$FocusStyleOption$0 = (value) => value[0];

export class RenderModeOption extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const LayoutOption$RenderModeOption = ($0) => new RenderModeOption($0);
export const LayoutOption$isRenderModeOption = (value) =>
  value instanceof RenderModeOption;
export const LayoutOption$RenderModeOption$0 = (value) => value[0];

export class OptionRecord extends $CustomType {
  constructor(hover, focus, mode) {
    super();
    this.hover = hover;
    this.focus = focus;
    this.mode = mode;
  }
}
export const OptionRecord$OptionRecord = (hover, focus, mode) =>
  new OptionRecord(hover, focus, mode);
export const OptionRecord$isOptionRecord = (value) =>
  value instanceof OptionRecord;
export const OptionRecord$OptionRecord$hover = (value) => value.hover;
export const OptionRecord$OptionRecord$0 = (value) => value.hover;
export const OptionRecord$OptionRecord$focus = (value) => value.focus;
export const OptionRecord$OptionRecord$1 = (value) => value.focus;
export const OptionRecord$OptionRecord$mode = (value) => value.mode;
export const OptionRecord$OptionRecord$2 = (value) => value.mode;

export class Spaced extends $CustomType {
  constructor(class$, x, y) {
    super();
    this.class = class$;
    this.x = x;
    this.y = y;
  }
}
export const Spacing$Spaced = (class$, x, y) => new Spaced(class$, x, y);
export const Spacing$isSpaced = (value) => value instanceof Spaced;
export const Spacing$Spaced$class = (value) => value.class;
export const Spacing$Spaced$0 = (value) => value.class;
export const Spacing$Spaced$x = (value) => value.x;
export const Spacing$Spaced$1 = (value) => value.x;
export const Spacing$Spaced$y = (value) => value.y;
export const Spacing$Spaced$2 = (value) => value.y;

export class Padding extends $CustomType {
  constructor(class$, top, right, bottom, left) {
    super();
    this.class = class$;
    this.top = top;
    this.right = right;
    this.bottom = bottom;
    this.left = left;
  }
}
export const Padding$Padding = (class$, top, right, bottom, left) =>
  new Padding(class$, top, right, bottom, left);
export const Padding$isPadding = (value) => value instanceof Padding;
export const Padding$Padding$class = (value) => value.class;
export const Padding$Padding$0 = (value) => value.class;
export const Padding$Padding$top = (value) => value.top;
export const Padding$Padding$1 = (value) => value.top;
export const Padding$Padding$right = (value) => value.right;
export const Padding$Padding$2 = (value) => value.right;
export const Padding$Padding$bottom = (value) => value.bottom;
export const Padding$Padding$3 = (value) => value.bottom;
export const Padding$Padding$left = (value) => value.left;
export const Padding$Padding$4 = (value) => value.left;

export class AdjustmentCalculation extends $CustomType {
  constructor(vertical, height, size) {
    super();
    this.vertical = vertical;
    this.height = height;
    this.size = size;
  }
}
export const AdjustmentCalculation$AdjustmentCalculation = (vertical, height, size) =>
  new AdjustmentCalculation(vertical, height, size);
export const AdjustmentCalculation$isAdjustmentCalculation = (value) =>
  value instanceof AdjustmentCalculation;
export const AdjustmentCalculation$AdjustmentCalculation$vertical = (value) =>
  value.vertical;
export const AdjustmentCalculation$AdjustmentCalculation$0 = (value) =>
  value.vertical;
export const AdjustmentCalculation$AdjustmentCalculation$height = (value) =>
  value.height;
export const AdjustmentCalculation$AdjustmentCalculation$1 = (value) =>
  value.height;
export const AdjustmentCalculation$AdjustmentCalculation$size = (value) =>
  value.size;
export const AdjustmentCalculation$AdjustmentCalculation$2 = (value) =>
  value.size;

/**
 * Add a node name to an existing node name
 */
export function add_node_name(new_node, old) {
  if (old instanceof Generic) {
    return new NodeName(new_node);
  } else if (old instanceof NodeName) {
    let name = old[0];
    return new Embedded(name, new_node);
  } else {
    return old;
  }
}

/**
 * Get the class name for horizontal alignment
 */
export function align_x_name(align) {
  if (align instanceof Left) {
    return ($classes.aligned_horizontally + " ") + $classes.align_left;
  } else if (align instanceof CenterX) {
    return ($classes.aligned_horizontally + " ") + $classes.align_center_x;
  } else {
    return ($classes.aligned_horizontally + " ") + $classes.align_right;
  }
}

/**
 * Get the class name for vertical alignment
 */
export function align_y_name(align) {
  if (align instanceof Top) {
    return ($classes.aligned_vertically + " ") + $classes.align_top;
  } else if (align instanceof CenterY) {
    return ($classes.aligned_vertically + " ") + $classes.align_center_y;
  } else {
    return ($classes.aligned_vertically + " ") + $classes.align_bottom;
  }
}

/**
 * Convert a float to a class name component (multiply by 255 and round)
 */
export function float_class(x) {
  return $int.to_string($float.round(x * 255.0));
}

/**
 * Get the transform class name for a transformation
 */
export function transform_class(transform) {
  if (transform instanceof Untransformed) {
    return new $option.None();
  } else if (transform instanceof Moved) {
    let x = transform[0][0];
    let y = transform[0][1];
    let z = transform[0][2];
    return new $option.Some(
      (((("mv-" + float_class(x)) + "-") + float_class(y)) + "-") + float_class(
        z,
      ),
    );
  } else {
    let angle = transform.angle;
    let tx = transform.translate[0];
    let ty = transform.translate[1];
    let tz = transform.translate[2];
    let sx = transform.scale[0];
    let sy = transform.scale[1];
    let sz = transform.scale[2];
    let ox = transform.origin[0];
    let oy = transform.origin[1];
    let oz = transform.origin[2];
    return new $option.Some(
      (((((((((((((((((("tfrm-" + float_class(tx)) + "-") + float_class(ty)) + "-") + float_class(
        tz,
      )) + "-") + float_class(sx)) + "-") + float_class(sy)) + "-") + float_class(
        sz,
      )) + "-") + float_class(ox)) + "-") + float_class(oy)) + "-") + float_class(
        oz,
      )) + "-") + float_class(angle),
    );
  }
}

/**
 * Get the transform CSS value for a transformation
 */
export function transform_value(transform) {
  if (transform instanceof Untransformed) {
    return new $option.None();
  } else if (transform instanceof Moved) {
    let x = transform[0][0];
    let y = transform[0][1];
    let z = transform[0][2];
    return new $option.Some(
      ((((("translate3d(" + $float.to_string(x)) + "px, ") + $float.to_string(y)) + "px, ") + $float.to_string(
        z,
      )) + "px)",
    );
  } else {
    let angle = transform.angle;
    let tx = transform.translate[0];
    let ty = transform.translate[1];
    let tz = transform.translate[2];
    let sx = transform.scale[0];
    let sy = transform.scale[1];
    let sz = transform.scale[2];
    let ox = transform.origin[0];
    let oy = transform.origin[1];
    let oz = transform.origin[2];
    let translate = ((((("translate3d(" + $float.to_string(tx)) + "px, ") + $float.to_string(
      ty,
    )) + "px, ") + $float.to_string(tz)) + "px)";
    let scale = ((((("scale3d(" + $float.to_string(sx)) + ", ") + $float.to_string(
      sy,
    )) + ", ") + $float.to_string(sz)) + ")";
    let rotate = ((((((("rotate3d(" + $float.to_string(ox)) + ", ") + $float.to_string(
      oy,
    )) + ", ") + $float.to_string(oz)) + ", ") + $float.to_string(angle)) + "rad)";
    return new $option.Some((((translate + " ") + scale) + " ") + rotate);
  }
}

/**
 * Compose a transformation with a transform component
 */
export function compose_transformation(transform, component) {
  if (transform instanceof Untransformed) {
    if (component instanceof MoveX) {
      let x = component[0];
      return new Moved([x, 0.0, 0.0]);
    } else if (component instanceof MoveY) {
      let y = component[0];
      return new Moved([0.0, y, 0.0]);
    } else if (component instanceof MoveZ) {
      let z = component[0];
      return new Moved([0.0, 0.0, z]);
    } else if (component instanceof MoveXYZ) {
      let xyz = component[0];
      return new Moved(xyz);
    } else if (component instanceof Rotate) {
      let xyz = component.origin;
      let angle = component.angle;
      return new FullTransform([0.0, 0.0, 0.0], [1.0, 1.0, 1.0], xyz, angle);
    } else {
      let xyz = component[0];
      return new FullTransform([0.0, 0.0, 0.0], xyz, [0.0, 0.0, 1.0], 0.0);
    }
  } else if (transform instanceof Moved) {
    let x = transform[0][0];
    let y = transform[0][1];
    let z = transform[0][2];
    if (component instanceof MoveX) {
      let new_x = component[0];
      return new Moved([new_x, y, z]);
    } else if (component instanceof MoveY) {
      let new_y = component[0];
      return new Moved([x, new_y, z]);
    } else if (component instanceof MoveZ) {
      let new_z = component[0];
      return new Moved([x, y, new_z]);
    } else if (component instanceof MoveXYZ) {
      let xyz = component[0];
      return new Moved(xyz);
    } else if (component instanceof Rotate) {
      let xyz = component.origin;
      let angle = component.angle;
      return new FullTransform([x, y, z], [1.0, 1.0, 1.0], xyz, angle);
    } else {
      let scale = component[0];
      return new FullTransform([x, y, z], scale, [0.0, 0.0, 1.0], 0.0);
    }
  } else {
    let scaled = transform.scale;
    let origin = transform.origin;
    let angle = transform.angle;
    let x = transform.translate[0];
    let y = transform.translate[1];
    let z = transform.translate[2];
    if (component instanceof MoveX) {
      let new_x = component[0];
      return new FullTransform([new_x, y, z], scaled, origin, angle);
    } else if (component instanceof MoveY) {
      let new_y = component[0];
      return new FullTransform([x, new_y, z], scaled, origin, angle);
    } else if (component instanceof MoveZ) {
      let new_z = component[0];
      return new FullTransform([x, y, new_z], scaled, origin, angle);
    } else if (component instanceof MoveXYZ) {
      let new_move = component[0];
      return new FullTransform(new_move, scaled, origin, angle);
    } else if (component instanceof Rotate) {
      let new_origin = component.origin;
      let new_angle = component.angle;
      return new FullTransform([x, y, z], scaled, new_origin, new_angle);
    } else {
      let new_scale = component[0];
      return new FullTransform([x, y, z], new_scale, origin, angle);
    }
  }
}

/**
 * Check if a style can be skipped (already in common_values)
 */
export function skippable(flag, style_val) {
  let $ = flag === $flag.border_width;
  if ($) {
    if (style_val instanceof Single) {
      let val = style_val.value;
      if (val === "0px") {
        return true;
      } else if (val === "1px") {
        return true;
      } else if (val === "2px") {
        return true;
      } else if (val === "3px") {
        return true;
      } else if (val === "4px") {
        return true;
      } else if (val === "5px") {
        return true;
      } else if (val === "6px") {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  } else {
    if (style_val instanceof FontSize) {
      let i = style_val.size;
      return (i >= 8) && (i <= 32);
    } else if (style_val instanceof PaddingStyle) {
      let t = style_val.top;
      let r = style_val.right;
      let b = style_val.bottom;
      let l = style_val.left;
      return ((((t === b) && (t === r)) && (t === l)) && (t >= 0.0)) && (t <= 24.0);
    } else {
      return false;
    }
  }
}

/**
 * Render width attribute to flags, classes, and styles
 */
export function render_width(w) {
  if (w instanceof Px) {
    let px = w[0];
    return [
      $flag.none,
      ($classes.width_exact + " width-px-") + $int.to_string(px),
      toList([
        new Single(
          "width-px-" + $int.to_string(px),
          "width",
          $int.to_string(px) + "px",
        ),
      ]),
    ];
  } else if (w instanceof Content) {
    return [
      $flag.add($flag.width_content, $flag.none),
      $classes.width_content,
      toList([]),
    ];
  } else if (w instanceof Fill) {
    let portion = w.portion;
    let $ = portion === 1;
    if ($) {
      return [
        $flag.add($flag.width_fill, $flag.none),
        $classes.width_fill,
        toList([]),
      ];
    } else {
      return [
        $flag.add($flag.width_fill, $flag.none),
        ($classes.width_fill_portion + " width-fill-") + $int.to_string(portion),
        toList([
          new Single(
            ((($classes.any + ".") + $classes.row) + " > ") + $style.dot(
              "width-fill-" + $int.to_string(portion),
            ),
            "flex-grow",
            $int.to_string(portion * 100_000),
          ),
        ]),
      ];
    }
  } else if (w instanceof Min) {
    let min_size = w.min;
    let len = w.length;
    let class$ = "min-width-" + $int.to_string(min_size);
    let style_val = new Single(
      class$,
      "min-width",
      $int.to_string(min_size) + "px",
    );
    let $ = render_width(len);
    let new_flag;
    let new_attrs;
    let new_style;
    new_flag = $[0];
    new_attrs = $[1];
    new_style = $[2];
    return [
      $flag.add($flag.width_between, new_flag),
      (class$ + " ") + new_attrs,
      listPrepend(style_val, new_style),
    ];
  } else {
    let max_size = w.max;
    let len = w.length;
    let class$ = "max-width-" + $int.to_string(max_size);
    let style_val = new Single(
      class$,
      "max-width",
      $int.to_string(max_size) + "px",
    );
    let $ = render_width(len);
    let new_flag;
    let new_attrs;
    let new_style;
    new_flag = $[0];
    new_attrs = $[1];
    new_style = $[2];
    return [
      $flag.add($flag.width_between, new_flag),
      (class$ + " ") + new_attrs,
      listPrepend(style_val, new_style),
    ];
  }
}

/**
 * Render height attribute to flags, classes, and styles
 */
export function render_height(h) {
  if (h instanceof Px) {
    let px = h[0];
    let val = $int.to_string(px);
    let name = "height-px-" + val;
    return [
      $flag.none,
      ($classes.height_exact + " ") + name,
      toList([new Single(name, "height", val + "px")]),
    ];
  } else if (h instanceof Content) {
    return [
      $flag.add($flag.height_content, $flag.none),
      $classes.height_content,
      toList([]),
    ];
  } else if (h instanceof Fill) {
    let portion = h.portion;
    let $ = portion === 1;
    if ($) {
      return [
        $flag.add($flag.height_fill, $flag.none),
        $classes.height_fill,
        toList([]),
      ];
    } else {
      return [
        $flag.add($flag.height_fill, $flag.none),
        ($classes.height_fill_portion + " height-fill-") + $int.to_string(
          portion,
        ),
        toList([
          new Single(
            ((($classes.any + ".") + $classes.column) + " > ") + $style.dot(
              "height-fill-" + $int.to_string(portion),
            ),
            "flex-grow",
            $int.to_string(portion * 100_000),
          ),
        ]),
      ];
    }
  } else if (h instanceof Min) {
    let min_size = h.min;
    let len = h.length;
    let class$ = "min-height-" + $int.to_string(min_size);
    let style_val = new Single(
      class$,
      "min-height",
      $int.to_string(min_size) + "px !important",
    );
    let $ = render_height(len);
    let new_flag;
    let new_attrs;
    let new_style;
    new_flag = $[0];
    new_attrs = $[1];
    new_style = $[2];
    return [
      $flag.add($flag.height_between, new_flag),
      (class$ + " ") + new_attrs,
      listPrepend(style_val, new_style),
    ];
  } else {
    let max_size = h.max;
    let len = h.length;
    let class$ = "max-height-" + $int.to_string(max_size);
    let style_val = new Single(
      class$,
      "max-height",
      $int.to_string(max_size) + "px",
    );
    let $ = render_height(len);
    let new_flag;
    let new_attrs;
    let new_style;
    new_flag = $[0];
    new_attrs = $[1];
    new_style = $[2];
    return [
      $flag.add($flag.height_between, new_flag),
      (class$ + " ") + new_attrs,
      listPrepend(style_val, new_style),
    ];
  }
}

/**
 * Format a color as CSS rgba() string
 */
export function format_color(color) {
  let red;
  let green;
  let blue;
  let alpha;
  red = color.red;
  green = color.green;
  blue = color.blue;
  alpha = color.alpha;
  return ((((((("rgba(" + $int.to_string($float.round(red * 255.0))) + ",") + $int.to_string(
    $float.round(green * 255.0),
  )) + ",") + $int.to_string($float.round(blue * 255.0))) + ",") + $float.to_string(
    alpha,
  )) + ")";
}

/**
 * Format a color as a class name component
 */
export function format_color_class(color) {
  let red;
  let green;
  let blue;
  let alpha;
  red = color.red;
  green = color.green;
  blue = color.blue;
  alpha = color.alpha;
  return (((((float_class(red) + "-") + float_class(green)) + "-") + float_class(
    blue,
  )) + "-") + float_class(alpha);
}

/**
 * Get the spacing class name
 */
export function spacing_name(x, y) {
  return (("spacing-" + $int.to_string(x)) + "-") + $int.to_string(y);
}

/**
 * Get the padding class name (Float version)
 */
export function padding_name_float(top, right, bottom, left) {
  return (((((("pad-" + $int.to_string($float.round(top))) + "-") + $int.to_string(
    $float.round(right),
  )) + "-") + $int.to_string($float.round(bottom))) + "-") + $int.to_string(
    $float.round(left),
  );
}

/**
 * Get the length class name for grid templates
 */
export function length_class_name(x) {
  if (x instanceof Px) {
    let px = x[0];
    return $int.to_string(px) + "px";
  } else if (x instanceof Content) {
    return "auto";
  } else if (x instanceof Fill) {
    let i = x.portion;
    return $int.to_string(i) + "fr";
  } else if (x instanceof Min) {
    let min = x.min;
    let len = x.length;
    return ("min" + $int.to_string(min)) + length_class_name(len);
  } else {
    let max = x.max;
    let len = x.length;
    return ("max" + $int.to_string(max)) + length_class_name(len);
  }
}

/**
 * Format a drop shadow for CSS
 */
export function format_drop_shadow(shadow) {
  let color;
  let offset_x;
  let offset_y;
  let blur;
  color = shadow.color;
  blur = shadow.blur;
  offset_x = shadow.offset[0];
  offset_y = shadow.offset[1];
  return $string.join(
    toList([
      $float.to_string($int.to_float(offset_x)) + "px",
      $float.to_string($int.to_float(offset_y)) + "px",
      $float.to_string($int.to_float(blur)) + "px",
      format_color(color),
    ]),
    " ",
  );
}

/**
 * Format a text shadow for CSS
 */
export function format_text_shadow(shadow) {
  let color;
  let offset_x;
  let offset_y;
  let blur;
  color = shadow.color;
  blur = shadow.blur;
  offset_x = shadow.offset[0];
  offset_y = shadow.offset[1];
  return $string.join(
    toList([
      $float.to_string($int.to_float(offset_x)) + "px",
      $float.to_string($int.to_float(offset_y)) + "px",
      $float.to_string($int.to_float(blur)) + "px",
      format_color(color),
    ]),
    " ",
  );
}

/**
 * Get the style name (class name) for a style
 */
export function get_style_name(style_val) {
  if (style_val instanceof Style) {
    let class$ = style_val.selector;
    return class$;
  } else if (style_val instanceof FontFamily) {
    let name = style_val.class;
    return name;
  } else if (style_val instanceof FontSize) {
    let i = style_val.size;
    return "font-size-" + $int.to_string(i);
  } else if (style_val instanceof Single) {
    let class$ = style_val.class;
    return class$;
  } else if (style_val instanceof Colored) {
    let class$ = style_val.class;
    return class$;
  } else if (style_val instanceof SpacingStyle) {
    let classes = style_val.class;
    return classes;
  } else if (style_val instanceof BorderWidth) {
    let classes = style_val.class;
    return classes;
  } else if (style_val instanceof PaddingStyle) {
    let classes = style_val.class;
    return classes;
  } else if (style_val instanceof GridTemplateStyle) {
    let spacing = style_val.spacing;
    let columns = style_val.columns;
    let rows = style_val.rows;
    return (((((("grid-rows-" + $string.join(
      $list.map(rows, length_class_name),
      "-",
    )) + "-cols-") + $string.join($list.map(columns, length_class_name), "-")) + "-space-x-") + length_class_name(
      spacing[0],
    )) + "-space-y-") + length_class_name(spacing[1]);
  } else if (style_val instanceof GridPosition) {
    let row = style_val.row;
    let col = style_val.col;
    let width = style_val.width;
    let height = style_val.height;
    return (((((("gp grid-pos-" + $int.to_string(row)) + "-") + $int.to_string(
      col,
    )) + "-") + $int.to_string(width)) + "-") + $int.to_string(height);
  } else if (style_val instanceof Transform) {
    let x = style_val[0];
    return $option.unwrap(transform_class(x), "");
  } else if (style_val instanceof PseudoSelector) {
    let selector = style_val.pseudo;
    let sub_style = style_val.styles;
    let _block;
    if (selector instanceof Focus) {
      _block = "fs";
    } else if (selector instanceof Hover) {
      _block = "hv";
    } else {
      _block = "act";
    }
    let name = _block;
    let _pipe = sub_style;
    let _pipe$1 = $list.map(
      _pipe,
      (sty) => {
        let $ = get_style_name(sty);
        if ($ === "") {
          return $;
        } else {
          let style_name = $;
          return (style_name + "-") + name;
        }
      },
    );
    return $string.join(_pipe$1, " ");
  } else if (style_val instanceof Transparency) {
    let name = style_val.class;
    return name;
  } else {
    let name = style_val.class;
    return name;
  }
}

/**
 * Add nearby children to existing children list
 * 
 * @ignore
 */
function add_children(existing, nearby_children) {
  if (nearby_children instanceof NoNearbyChildren) {
    return existing;
  } else if (nearby_children instanceof ChildrenBehind) {
    let behind = nearby_children[0];
    return $list.append(behind, existing);
  } else if (nearby_children instanceof ChildrenInFront) {
    let in_front = nearby_children[0];
    return $list.append(existing, in_front);
  } else {
    let behind = nearby_children.behind;
    let in_front = nearby_children.in_front;
    let _pipe = $list.append(behind, existing);
    return $list.append(_pipe, in_front);
  }
}

/**
 * Get font adjustment rules (parent and text styles)
 * 
 * @ignore
 */
function font_adjustment_rules(calc) {
  let parent_rules = toList([["display", "block"]]);
  let text_rules = toList([
    ["display", "inline-block"],
    ["line-height", $float.to_string(calc.height)],
    ["vertical-align", $float.to_string(calc.vertical) + "em"],
    ["font-size", $float.to_string(calc.size) + "em"],
  ]);
  return [parent_rules, text_rules];
}

/**
 * Render a CSS bracket rule
 * 
 * @ignore
 */
function bracket(selector, rules) {
  let _block;
  let _pipe = $list.map(
    rules,
    (pair) => {
      let name;
      let val;
      name = pair[0];
      val = pair[1];
      return ((name + ": ") + val) + ";";
    },
  );
  _block = $string.join(_pipe, "");
  let rendered_pairs = _block;
  return ((selector + " {") + rendered_pairs) + "}";
}

/**
 * Render font rules for a specific size class
 * 
 * @ignore
 */
function font_rule(name, modifier, parent_and_text) {
  let parent_adj;
  let text_adjustment;
  parent_adj = parent_and_text[0];
  text_adjustment = parent_and_text[1];
  return toList([
    bracket(
      ((((((("." + name) + ".") + modifier) + ", ") + ".") + name) + " .") + modifier,
      parent_adj,
    ),
    bracket(
      (((((((((("." + name) + ".") + modifier) + "> .") + $classes.text) + ", .") + name) + " .") + modifier) + " > .") + $classes.text,
      text_adjustment,
    ),
  ]);
}

/**
 * Render adjustment rules when font has metrics
 * 
 * @ignore
 */
function render_font_adjustment_rule(
  font_to_adjust,
  adjustment,
  other_font_name
) {
  let _block;
  let $ = font_to_adjust === other_font_name;
  if ($) {
    _block = font_to_adjust;
  } else {
    _block = (other_font_name + " .") + font_to_adjust;
  }
  let name = _block;
  let full;
  let capital;
  full = adjustment[0];
  capital = adjustment[1];
  let full_rules = font_rule(
    name,
    $classes.full_size,
    font_adjustment_rules(full),
  );
  let capital_rules = font_rule(
    name,
    $classes.size_by_capital,
    font_adjustment_rules(capital),
  );
  return $string.join($list.append(capital_rules, full_rules), " ");
}

/**
 * Render null adjustment rules when font has no metrics
 * 
 * @ignore
 */
function render_null_adjustment_rule(font_to_adjust, other_font_name) {
  let _block;
  let $ = font_to_adjust === other_font_name;
  if ($) {
    _block = font_to_adjust;
  } else {
    _block = (other_font_name + " .") + font_to_adjust;
  }
  let name = _block;
  return $string.join(
    toList([
      bracket(
        ((((((("." + name) + ".") + $classes.size_by_capital) + ", ") + ".") + name) + " .") + $classes.size_by_capital,
        toList([["line-height", "1"]]),
      ),
      bracket(
        (((((((((("." + name) + ".") + $classes.size_by_capital) + "> .") + $classes.text) + ", .") + name) + " .") + $classes.size_by_capital) + " > .") + $classes.text,
        toList([["vertical-align", "0"], ["line-height", "1"]]),
      ),
    ]),
    " ",
  );
}

/**
 * Convert font Adjustment metrics to CSS rules
 * 
 * @ignore
 */
function convert_adjustment(adjustment) {
  let lines = toList([
    adjustment.capital,
    adjustment.baseline,
    adjustment.descender,
    adjustment.lowercase,
  ]);
  let ascender = $list.fold(
    lines,
    adjustment.capital,
    (acc, x) => {
      let $ = x > acc;
      if ($) {
        return x;
      } else {
        return acc;
      }
    },
  );
  let descender = $list.fold(
    lines,
    adjustment.descender,
    (acc, x) => {
      let $ = x < acc;
      if ($) {
        return x;
      } else {
        return acc;
      }
    },
  );
  let _block;
  let _pipe = lines;
  let _pipe$1 = $list.filter(
    _pipe,
    (x) => { return $float.absolute_value(x - descender) > 0.0001; },
  );
  _block = $list.fold(
    _pipe$1,
    adjustment.baseline,
    (acc, x) => {
      let $ = x < acc;
      if ($) {
        return x;
      } else {
        return acc;
      }
    },
  );
  let new_baseline = _block;
  let capital_size = divideFloat(1.0, (ascender - new_baseline));
  let capital_vertical = 1.0 - ascender;
  let full_size = divideFloat(1.0, (ascender - descender));
  let full_vertical = 1.0 - ascender;
  let full = new AdjustmentCalculation(
    full_vertical,
    divideFloat((ascender - descender), full_size),
    full_size,
  );
  let capital = new AdjustmentCalculation(
    capital_vertical,
    divideFloat((ascender - new_baseline), capital_size),
    capital_size,
  );
  return [full, capital];
}

/**
 * Check if any typeface has an adjustment
 * 
 * @ignore
 */
function typeface_adjustment(typefaces) {
  return $list.fold_until(
    typefaces,
    new $option.None(),
    (_, face) => {
      if (face instanceof FontWith) {
        let $ = face.adjustment;
        if ($ instanceof $option.Some) {
          let adj = $[0];
          let $1 = convert_adjustment(adj);
          let full;
          let capital;
          full = $1[0];
          capital = $1[1];
          return new $list.Stop(new $option.Some([full, capital]));
        } else {
          return new $list.Continue(new $option.None());
        }
      } else {
        return new $list.Continue(new $option.None());
      }
    },
  );
}

/**
 * Render top-level font imports and adjustments
 * 
 * @ignore
 */
function render_top_level_values(rules) {
  if (rules instanceof $Empty) {
    return "";
  } else {
    let _block;
    let _pipe = $list.map(
      rules,
      (pair) => {
        let typefaces;
        typefaces = pair[1];
        let _pipe = typefaces;
        let _pipe$1 = $list.filter(
          _pipe,
          (font) => {
            if (font instanceof ImportFont) {
              return true;
            } else {
              return false;
            }
          },
        );
        let _pipe$2 = $list.map(
          _pipe$1,
          (font) => {
            if (font instanceof ImportFont) {
              let url = font.url;
              return ("@import url('" + url) + "');";
            } else {
              return "";
            }
          },
        );
        return $string.join(_pipe$2, "\n");
      },
    );
    _block = $string.join(_pipe, "\n");
    let font_imports = _block;
    let all_names = $list.map(rules, (pair) => { return pair[0]; });
    let _block$1;
    let _pipe$1 = $list.map(
      rules,
      (pair) => {
        let name;
        let typefaces;
        name = pair[0];
        typefaces = pair[1];
        let $ = typeface_adjustment(typefaces);
        if ($ instanceof $option.Some) {
          let adjustment = $[0];
          let _pipe$1 = $list.map(
            all_names,
            (other_name) => {
              return render_font_adjustment_rule(name, adjustment, other_name);
            },
          );
          return $string.join(_pipe$1, "");
        } else {
          let _pipe$1 = $list.map(
            all_names,
            (other_name) => {
              return render_null_adjustment_rule(name, other_name);
            },
          );
          return $string.join(_pipe$1, "");
        }
      },
    );
    _block$1 = $string.join(_pipe$1, "\n");
    let font_adjustments = _block$1;
    return (font_imports + "\n") + font_adjustments;
  }
}

/**
 * Extract font family declarations for top-level processing
 * 
 * @ignore
 */
function top_level_value(rule) {
  if (rule instanceof FontFamily) {
    let name = rule.class;
    let typefaces = rule.fonts;
    return new $option.Some([name, typefaces]);
  } else {
    return new $option.None();
  }
}

/**
 * Render a style rule with selector and properties
 * 
 * @ignore
 */
function render_style(opts, maybe_pseudo, selector, props) {
  let rendered_props = $list.fold(
    props,
    "",
    (acc, prop) => {
      let key;
      let val;
      key = prop.name;
      val = prop.value;
      return ((((acc + "\n  ") + key) + ": ") + val) + ";";
    },
  );
  if (maybe_pseudo instanceof $option.Some) {
    let pseudo = maybe_pseudo[0];
    if (pseudo instanceof Focus) {
      return ((((((((((((((((((((selector + "-fs:focus {") + rendered_props) + "\n}\n") + ".") + $classes.any) + ":focus ") + selector) + "-fs {") + rendered_props) + "\n}\n") + selector) + "-fs:focus-within {") + rendered_props) + "\n}\n") + ".ui-slide-bar:focus + ") + $style.dot(
        $classes.any,
      )) + " .focusable-thumb") + selector) + "-fs {") + rendered_props) + "\n}\n";
    } else if (pseudo instanceof Hover) {
      let $ = opts.hover;
      if ($ instanceof NoHover) {
        return "";
      } else if ($ instanceof AllowHover) {
        return ((selector + "-hv:hover {") + rendered_props) + "\n}\n";
      } else {
        return ((selector + "-hv {") + rendered_props) + "\n}\n";
      }
    } else {
      return ((selector + "-act:active {") + rendered_props) + "\n}\n";
    }
  } else {
    return ((selector + " {") + rendered_props) + "\n}\n";
  }
}

/**
 * Convert a Length to CSS grid length string, handling Min/Max constraints
 * 
 * @ignore
 */
function to_grid_length(loop$minimum, loop$maximum, loop$length) {
  while (true) {
    let minimum = loop$minimum;
    let maximum = loop$maximum;
    let length = loop$length;
    if (length instanceof Px) {
      let px = length[0];
      return $int.to_string(px) + "px";
    } else if (length instanceof Content) {
      if (minimum instanceof $option.Some) {
        if (maximum instanceof $option.Some) {
          let min_size = minimum[0];
          let max_size = maximum[0];
          return ((("minmax(" + $int.to_string(min_size)) + "px, ") + $int.to_string(
            max_size,
          )) + "px)";
        } else {
          let min_size = minimum[0];
          return ("minmax(" + $int.to_string(min_size)) + "px, max-content)";
        }
      } else if (maximum instanceof $option.Some) {
        let max_size = maximum[0];
        return ("minmax(max-content, " + $int.to_string(max_size)) + "px)";
      } else {
        return "max-content";
      }
    } else if (length instanceof Fill) {
      let i = length.portion;
      if (minimum instanceof $option.Some) {
        if (maximum instanceof $option.Some) {
          let min_size = minimum[0];
          let max_size = maximum[0];
          return ((("minmax(" + $int.to_string(min_size)) + "px, ") + $int.to_string(
            max_size,
          )) + "px)";
        } else {
          let min_size = minimum[0];
          return ((("minmax(" + $int.to_string(min_size)) + "px, ") + $int.to_string(
            i,
          )) + "fr)";
        }
      } else if (maximum instanceof $option.Some) {
        let max_size = maximum[0];
        return ("minmax(max-content, " + $int.to_string(max_size)) + "px)";
      } else {
        return $int.to_string(i) + "fr";
      }
    } else if (length instanceof Min) {
      let m = length.min;
      let len = length.length;
      loop$minimum = new $option.Some(m);
      loop$maximum = maximum;
      loop$length = len;
    } else {
      let m = length.max;
      let len = length.length;
      loop$minimum = minimum;
      loop$maximum = new $option.Some(m);
      loop$length = len;
    }
  }
}

/**
 * Check if a variant is small caps
 * 
 * @ignore
 */
function is_small_caps(variant) {
  if (variant instanceof VariantActive) {
    let name = variant[0];
    return name === "smcp";
  } else if (variant instanceof VariantOff) {
    return false;
  } else {
    let name = variant.name;
    let index = variant.index;
    return (name === "smcp") && (index === 1);
  }
}

/**
 * Check if a typeface has small caps
 * 
 * @ignore
 */
function has_small_caps(typeface) {
  if (typeface instanceof FontWith) {
    let variants = typeface.variants;
    return $list.any(variants, is_small_caps);
  } else {
    return false;
  }
}

/**
 * Get the font name for CSS font-family
 * 
 * @ignore
 */
function font_name(font) {
  if (font instanceof Serif) {
    return "serif";
  } else if (font instanceof SansSerif) {
    return "sans-serif";
  } else if (font instanceof Monospace) {
    return "monospace";
  } else if (font instanceof Typeface) {
    let name = font[0];
    return ("\"" + name) + "\"";
  } else if (font instanceof ImportFont) {
    let name = font.name;
    return ("\"" + name) + "\"";
  } else {
    let name = font.name;
    return ("\"" + name) + "\"";
  }
}

/**
 * Render variant to string
 */
export function render_variant(variant) {
  if (variant instanceof VariantActive) {
    let name = variant[0];
    return ("\"" + name) + "\"";
  } else if (variant instanceof VariantOff) {
    let name = variant[0];
    return ("\"" + name) + "\" 0";
  } else {
    let name = variant.name;
    let index = variant.index;
    return (("\"" + name) + "\" ") + $int.to_string(index);
  }
}

/**
 * Render font variants for a typeface
 * 
 * @ignore
 */
function render_variants(typeface) {
  if (typeface instanceof FontWith) {
    let variants = typeface.variants;
    return new $option.Some(
      (() => {
        let _pipe = variants;
        let _pipe$1 = $list.map(_pipe, render_variant);
        return $string.join(_pipe$1, ", ");
      })(),
    );
  } else {
    return new $option.None();
  }
}

/**
 * Render a single style rule to CSS
 * 
 * @ignore
 */
function render_style_rule(opts, rule, maybe_pseudo) {
  if (rule instanceof Style) {
    let selector = rule.selector;
    let props = rule.properties;
    return render_style(opts, maybe_pseudo, selector, props);
  } else if (rule instanceof FontFamily) {
    let name = rule.class;
    let typefaces = rule.fonts;
    let _block;
    let _pipe = typefaces;
    let _pipe$1 = $list.filter(
      _pipe,
      (t) => {
        let $ = render_variants(t);
        if ($ instanceof $option.Some) {
          return true;
        } else {
          return false;
        }
      },
    );
    let _pipe$2 = $list.map(
      _pipe$1,
      (t) => {
        let $ = render_variants(t);
        if ($ instanceof $option.Some) {
          let v = $[0];
          return v;
        } else {
          return "";
        }
      },
    );
    _block = $string.join(_pipe$2, ", ");
    let features = _block;
    let families = toList([
      new Property(
        "font-family",
        (() => {
          let _pipe$3 = typefaces;
          let _pipe$4 = $list.map(_pipe$3, font_name);
          return $string.join(_pipe$4, ", ");
        })(),
      ),
      new Property("font-feature-settings", features),
      new Property(
        "font-variant",
        (() => {
          let $ = $list.any(typefaces, has_small_caps);
          if ($) {
            return "small-caps";
          } else {
            return "normal";
          }
        })(),
      ),
    ]);
    return render_style(opts, maybe_pseudo, "." + name, families);
  } else if (rule instanceof FontSize) {
    let size = rule.size;
    return render_style(
      opts,
      maybe_pseudo,
      ".font-size-" + $int.to_string(size),
      toList([new Property("font-size", $int.to_string(size) + "px")]),
    );
  } else if (rule instanceof Single) {
    let class$ = rule.class;
    let property = rule.property;
    let value = rule.value;
    return render_style(
      opts,
      maybe_pseudo,
      "." + class$,
      toList([new Property(property, value)]),
    );
  } else if (rule instanceof Colored) {
    let class$ = rule.class;
    let property = rule.property;
    let color = rule.color;
    return render_style(
      opts,
      maybe_pseudo,
      "." + class$,
      toList([new Property(property, format_color(color))]),
    );
  } else if (rule instanceof SpacingStyle) {
    let classess = rule.class;
    let x = rule.x;
    let y = rule.y;
    let class$ = "." + classess;
    let half_x = $float.to_string($int.to_float(x) / 2.0) + "px";
    let half_y = $float.to_string($int.to_float(y) / 2.0) + "px";
    let x_px = $int.to_string(x) + "px";
    let y_px = $int.to_string(y) + "px";
    let row = "." + $classes.row;
    let wrapped_row = ("." + $classes.wrapped) + row;
    let column = "." + $classes.column;
    let page = "." + $classes.page;
    let paragraph = "." + $classes.paragraph;
    let left = "." + $classes.align_left;
    let right = "." + $classes.align_right;
    let any = "." + $classes.any;
    let _pipe = toList([
      render_style(
        opts,
        maybe_pseudo,
        ((((class$ + row) + " > ") + any) + " + ") + any,
        toList([new Property("margin-left", x_px)]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        ((class$ + wrapped_row) + " > ") + any,
        toList([new Property("margin", (half_y + " ") + half_x)]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        ((((class$ + column) + " > ") + any) + " + ") + any,
        toList([new Property("margin-top", y_px)]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        ((((class$ + page) + " > ") + any) + " + ") + any,
        toList([new Property("margin-top", y_px)]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        ((class$ + page) + " > ") + left,
        toList([new Property("margin-right", x_px)]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        ((class$ + page) + " > ") + right,
        toList([new Property("margin-left", x_px)]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        class$ + paragraph,
        toList([
          new Property(
            "line-height",
            ("calc(1em + " + $int.to_string(y)) + "px)",
          ),
        ]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        ("textarea" + any) + class$,
        toList([
          new Property(
            "line-height",
            ("calc(1em + " + $int.to_string(y)) + "px)",
          ),
          new Property("height", ("calc(100% + " + $int.to_string(y)) + "px)"),
        ]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        ((class$ + paragraph) + " > ") + left,
        toList([new Property("margin-right", x_px)]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        ((class$ + paragraph) + " > ") + right,
        toList([new Property("margin-left", x_px)]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        (class$ + paragraph) + "::after",
        toList([
          new Property("content", "''"),
          new Property("display", "block"),
          new Property("height", "0"),
          new Property("width", "0"),
          new Property(
            "margin-top",
            $int.to_string(-1 * (globalThis.Math.trunc(y / 2))) + "px",
          ),
        ]),
      ),
      render_style(
        opts,
        maybe_pseudo,
        (class$ + paragraph) + "::before",
        toList([
          new Property("content", "''"),
          new Property("display", "block"),
          new Property("height", "0"),
          new Property("width", "0"),
          new Property(
            "margin-bottom",
            $int.to_string(-1 * (globalThis.Math.trunc(y / 2))) + "px",
          ),
        ]),
      ),
    ]);
    return $string.join(_pipe, "");
  } else if (rule instanceof BorderWidth) {
    let class$ = rule.class;
    let top = rule.top;
    let right = rule.right;
    let bottom = rule.bottom;
    let left = rule.left;
    return render_style(
      opts,
      maybe_pseudo,
      "." + class$,
      toList([
        new Property(
          "border-width",
          (((((($int.to_string(top) + "px ") + $int.to_string(right)) + "px ") + $int.to_string(
            bottom,
          )) + "px ") + $int.to_string(left)) + "px",
        ),
      ]),
    );
  } else if (rule instanceof PaddingStyle) {
    let class$ = rule.class;
    let top = rule.top;
    let right = rule.right;
    let bottom = rule.bottom;
    let left = rule.left;
    return render_style(
      opts,
      maybe_pseudo,
      "." + class$,
      toList([
        new Property(
          "padding",
          (((((($float.to_string(top) + "px ") + $float.to_string(right)) + "px ") + $float.to_string(
            bottom,
          )) + "px ") + $float.to_string(left)) + "px",
        ),
      ]),
    );
  } else if (rule instanceof GridTemplateStyle) {
    let spacing = rule.spacing;
    let columns = rule.columns;
    let rows = rule.rows;
    let class$ = ((((((".grid-rows-" + $string.join(
      $list.map(rows, length_class_name),
      "-",
    )) + "-cols-") + $string.join($list.map(columns, length_class_name), "-")) + "-space-x-") + length_class_name(
      spacing[0],
    )) + "-space-y-") + length_class_name(spacing[1]);
    let y_spacing = to_grid_length(
      new $option.None(),
      new $option.None(),
      spacing[1],
    );
    let ms_columns = ("-ms-grid-columns: " + $string.join(
      $list.map(
        columns,
        (len) => {
          return to_grid_length(new $option.None(), new $option.None(), len);
        },
      ),
      y_spacing,
    )) + ";";
    let ms_rows = ("-ms-grid-rows: " + $string.join(
      $list.map(
        rows,
        (len) => {
          return to_grid_length(new $option.None(), new $option.None(), len);
        },
      ),
      y_spacing,
    )) + ";";
    let base = (((class$ + "{") + ms_columns) + ms_rows) + "}";
    let modern_columns = ("grid-template-columns: " + $string.join(
      $list.map(
        columns,
        (len) => {
          return to_grid_length(new $option.None(), new $option.None(), len);
        },
      ),
      " ",
    )) + ";";
    let modern_rows = ("grid-template-rows: " + $string.join(
      $list.map(
        rows,
        (len) => {
          return to_grid_length(new $option.None(), new $option.None(), len);
        },
      ),
      " ",
    )) + ";";
    let gap_x = ("grid-column-gap:" + to_grid_length(
      new $option.None(),
      new $option.None(),
      spacing[0],
    )) + ";";
    let gap_y = ("grid-row-gap:" + to_grid_length(
      new $option.None(),
      new $option.None(),
      spacing[1],
    )) + ";";
    let modern_grid = (((((class$ + "{") + modern_columns) + modern_rows) + gap_x) + gap_y) + "}";
    let supports = ("@supports (display:grid) {" + modern_grid) + "}";
    return ((base + "\n") + supports) + "\n";
  } else if (rule instanceof GridPosition) {
    let row = rule.row;
    let col = rule.col;
    let width = rule.width;
    let height = rule.height;
    let class$ = ((((((".grid-pos-" + $int.to_string(row)) + "-") + $int.to_string(
      col,
    )) + "-") + $int.to_string(width)) + "-") + $int.to_string(height);
    let ms_position = $string.join(
      toList([
        ("-ms-grid-row: " + $int.to_string(row)) + ";",
        ("-ms-grid-row-span: " + $int.to_string(height)) + ";",
        ("-ms-grid-column: " + $int.to_string(col)) + ";",
        ("-ms-grid-column-span: " + $int.to_string(width)) + ";",
      ]),
      " ",
    );
    let base = ((class$ + "{") + ms_position) + "}";
    let modern_position = $string.join(
      toList([
        ((("grid-row: " + $int.to_string(row)) + " / ") + $int.to_string(
          row + height,
        )) + ";",
        ((("grid-column: " + $int.to_string(col)) + " / ") + $int.to_string(
          col + width,
        )) + ";",
      ]),
      " ",
    );
    let modern_grid = ((class$ + "{") + modern_position) + "}";
    let supports = ("@supports (display:grid) {" + modern_grid) + "}";
    return ((base + "\n") + supports) + "\n";
  } else if (rule instanceof Transform) {
    let transformation = rule[0];
    let $ = transform_class(transformation);
    let $1 = transform_value(transformation);
    if ($ instanceof $option.Some && $1 instanceof $option.Some) {
      let class$ = $[0];
      let value = $1[0];
      return render_style(
        opts,
        maybe_pseudo,
        "." + class$,
        toList([new Property("transform", value)]),
      );
    } else {
      return "";
    }
  } else if (rule instanceof PseudoSelector) {
    let pseudo_class = rule.pseudo;
    let styles = rule.styles;
    return $list.fold(
      styles,
      "",
      (acc, nested_style) => {
        return acc + render_style_rule(
          opts,
          nested_style,
          new $option.Some(pseudo_class),
        );
      },
    );
  } else if (rule instanceof Transparency) {
    let class$ = rule.class;
    let transparency = rule.opacity;
    let _block;
    let _pipe = (1.0 - transparency);
    let _pipe$1 = $float.min(_pipe, 1.0);
    _block = $float.max(_pipe$1, 0.0);
    let opacity = _block;
    return render_style(
      opts,
      maybe_pseudo,
      "." + class$,
      toList([new Property("opacity", $float.to_string(opacity))]),
    );
  } else {
    let name = rule.class;
    let prop = rule.shadow;
    return render_style(
      opts,
      maybe_pseudo,
      "." + name,
      toList([new Property("box-shadow", prop)]),
    );
  }
}

/**
 * Convert styles to CSS string
 * 
 * @ignore
 */
function to_stylesheet_string(opts, stylesheet) {
  let result = $list.fold(
    stylesheet,
    [toList([]), toList([])],
    (acc, style_val) => {
      let top_level;
      let rules;
      top_level = acc[0];
      rules = acc[1];
      let new_rule = render_style_rule(opts, style_val, new $option.None());
      let new_rules = $list.append(rules, toList([new_rule]));
      let $ = top_level_value(style_val);
      if ($ instanceof $option.Some) {
        let font_data = $[0];
        return [listPrepend(font_data, top_level), new_rules];
      } else {
        return [top_level, new_rules];
      }
    },
  );
  let top_level = result[0];
  let rules = result[1];
  return render_top_level_values(top_level) + $string.join(rules, "");
}

/**
 * Reduce styles to remove duplicates
 * 
 * @ignore
 */
function reduce_styles(acc, style) {
  let cache;
  let existing;
  cache = acc[0];
  existing = acc[1];
  let style_name = get_style_name(style);
  let $ = $set.contains(cache, style_name);
  if ($) {
    return acc;
  } else {
    return [$set.insert(cache, style_name), listPrepend(style, existing)];
  }
}

/**
 * Format box shadow for CSS
 */
export function format_box_shadow(shadow) {
  let color;
  let offset;
  let blur;
  let size;
  color = shadow.color;
  offset = shadow.offset;
  blur = shadow.blur;
  size = shadow.size;
  let x;
  let y;
  x = offset[0];
  y = offset[1];
  return ((((((($int.to_string(x) + "px ") + $int.to_string(y)) + "px ") + $int.to_string(
    blur,
  )) + "px ") + $int.to_string(size)) + "px ") + format_color(color);
}

/**
 * Render focus style for dynamic stylesheet
 * 
 * @ignore
 */
function render_focus_style(focus) {
  let focused_within_selector = $style.dot($classes.focused_within) + ":focus-within";
  let any_selector = $style.dot($classes.any);
  let _block;
  let $ = focus.border_color;
  if ($ instanceof $option.Some) {
    let color = $[0];
    _block = toList([new Property("border-color", format_color(color))]);
  } else {
    _block = toList([]);
  }
  let border_prop = _block;
  let _block$1;
  let $1 = focus.background_color;
  if ($1 instanceof $option.Some) {
    let color = $1[0];
    _block$1 = toList([new Property("background-color", format_color(color))]);
  } else {
    _block$1 = toList([]);
  }
  let bg_prop = _block$1;
  let _block$2;
  let $2 = focus.shadow;
  if ($2 instanceof $option.Some) {
    let shadow = $2[0];
    _block$2 = toList([new Property("box-shadow", format_box_shadow(shadow))]);
  } else {
    _block$2 = toList([]);
  }
  let shadow_prop = _block$2;
  let focus_props = $list.flatten(
    toList([
      border_prop,
      bg_prop,
      shadow_prop,
      toList([new Property("outline", "none")]),
    ]),
  );
  let focusable_selector = (((((any_selector + ":focus .focusable, ") + any_selector) + ".focusable:focus, ") + ".ui-slide-bar:focus + ") + any_selector) + " .focusable-thumb";
  return toList([
    new Style(focused_within_selector, focus_props),
    new Style(focusable_selector, focus_props),
  ]);
}

/**
 * Add nearby children to keyed children list
 * 
 * @ignore
 */
function add_keyed_children(key, existing, nearby_children) {
  if (nearby_children instanceof NoNearbyChildren) {
    return existing;
  } else if (nearby_children instanceof ChildrenBehind) {
    let behind = nearby_children[0];
    return $list.append(
      $list.map(behind, (x) => { return [key, x]; }),
      existing,
    );
  } else if (nearby_children instanceof ChildrenInFront) {
    let in_front = nearby_children[0];
    return $list.append(
      existing,
      $list.map(in_front, (x) => { return [key, x]; }),
    );
  } else {
    let behind = nearby_children.behind;
    let in_front = nearby_children.in_front;
    let _pipe = $list.append(
      $list.map(behind, (x) => { return [key, x]; }),
      existing,
    );
    return $list.append(_pipe, $list.map(in_front, (x) => { return [key, x]; }));
  }
}

/**
 * Get the page class string
 */
export function page_class() {
  return ($classes.any + " ") + $classes.page;
}

/**
 * Get the paragraph class string
 */
export function paragraph_class() {
  return ($classes.any + " ") + $classes.paragraph;
}

/**
 * Get the grid class string
 */
export function grid_class() {
  return ($classes.any + " ") + $classes.grid;
}

/**
 * Get the single class string
 */
export function single_class() {
  return ($classes.any + " ") + $classes.single;
}

/**
 * Get the column class string
 */
export function column_class() {
  return ($classes.any + " ") + $classes.column;
}

/**
 * Get the row class string
 */
export function row_class() {
  return ($classes.any + " ") + $classes.row;
}

/**
 * Get context classes based on layout context
 */
export function context_classes(context) {
  if (context instanceof AsRow) {
    return row_class();
  } else if (context instanceof AsColumn) {
    return column_class();
  } else if (context instanceof AsEl) {
    return single_class();
  } else if (context instanceof AsGrid) {
    return grid_class();
  } else if (context instanceof AsParagraph) {
    return paragraph_class();
  } else {
    return page_class();
  }
}

/**
 * Create static root stylesheet element
 * 
 * @ignore
 */
function static_root(opts) {
  let $ = opts.mode;
  if ($ instanceof Layout) {
    return $element.element(
      "div",
      toList([]),
      toList([
        $element.element(
          "style",
          toList([]),
          toList([$element.text($style.rules())]),
        ),
      ]),
    );
  } else if ($ instanceof NoStaticStyleSheet) {
    return $element.text("");
  } else {
    return $element.element(
      "elm-ui-static-rules",
      toList([]),
      toList([$element.text($style.rules())]),
    );
  }
}

/**
 * Create stylesheet element with generated CSS
 * 
 * @ignore
 */
function to_stylesheet(opts, styles) {
  let css = to_stylesheet_string(opts, styles);
  let $ = opts.mode;
  if ($ instanceof Layout) {
    return $element.element(
      "div",
      toList([]),
      toList([
        $element.element("style", toList([]), toList([$element.text(css)])),
      ]),
    );
  } else if ($ instanceof NoStaticStyleSheet) {
    return $element.element(
      "div",
      toList([]),
      toList([
        $element.element("style", toList([]), toList([$element.text(css)])),
      ]),
    );
  } else {
    return $element.element("style", toList([]), toList([$element.text(css)]));
  }
}

function embed_with(static$, opts, styles, children) {
  let _block;
  {
    let $ = $list.fold(
      styles,
      [$set.new$(), render_focus_style(opts.focus)],
      reduce_styles,
    );
    let reduced_styles;
    reduced_styles = $[1];
    _block = to_stylesheet(opts, reduced_styles);
  }
  let dynamic_stylesheet = _block;
  if (static$) {
    return listPrepend(
      static_root(opts),
      listPrepend(dynamic_stylesheet, children),
    );
  } else {
    return listPrepend(dynamic_stylesheet, children);
  }
}

function embed_keyed(static$, opts, styles, children) {
  let _block;
  {
    let $ = $list.fold(
      styles,
      [$set.new$(), render_focus_style(opts.focus)],
      reduce_styles,
    );
    let reduced_styles;
    reduced_styles = $[1];
    _block = to_stylesheet(opts, reduced_styles);
  }
  let dynamic_stylesheet = _block;
  if (static$) {
    return listPrepend(
      ["static-stylesheet", static_root(opts)],
      listPrepend(["dynamic-stylesheet", dynamic_stylesheet], children),
    );
  } else {
    return listPrepend(["dynamic-stylesheet", dynamic_stylesheet], children);
  }
}

/**
 * Finalize the node by creating the actual HTML with alignment wrappers if needed
 */
export function finalize_node(has, node, attributes, children, embed_mode) {
  return (parent_context) => {
    let create_node = (node_name, attrs) => {
      if (children instanceof Unkeyed) {
        let unkeyed = children[0];
        if (node_name === "div") {
          return $element.element(
            "div",
            attrs,
            (() => {
              if (embed_mode instanceof NoStyleSheet) {
                return unkeyed;
              } else if (embed_mode instanceof StaticRootAndDynamic) {
                let opts = embed_mode.options;
                let styles = embed_mode.styles;
                return embed_with(true, opts, styles, unkeyed);
              } else {
                let opts = embed_mode.options;
                let styles = embed_mode.styles;
                return embed_with(false, opts, styles, unkeyed);
              }
            })(),
          );
        } else if (node_name === "p") {
          return $element.element(
            "p",
            attrs,
            (() => {
              if (embed_mode instanceof NoStyleSheet) {
                return unkeyed;
              } else if (embed_mode instanceof StaticRootAndDynamic) {
                let opts = embed_mode.options;
                let styles = embed_mode.styles;
                return embed_with(true, opts, styles, unkeyed);
              } else {
                let opts = embed_mode.options;
                let styles = embed_mode.styles;
                return embed_with(false, opts, styles, unkeyed);
              }
            })(),
          );
        } else {
          return $element.element(
            node_name,
            attrs,
            (() => {
              if (embed_mode instanceof NoStyleSheet) {
                return unkeyed;
              } else if (embed_mode instanceof StaticRootAndDynamic) {
                let opts = embed_mode.options;
                let styles = embed_mode.styles;
                return embed_with(true, opts, styles, unkeyed);
              } else {
                let opts = embed_mode.options;
                let styles = embed_mode.styles;
                return embed_with(false, opts, styles, unkeyed);
              }
            })(),
          );
        }
      } else {
        let keyed = children[0];
        let _block;
        if (embed_mode instanceof NoStyleSheet) {
          _block = keyed;
        } else if (embed_mode instanceof StaticRootAndDynamic) {
          let opts = embed_mode.options;
          let styles = embed_mode.styles;
          _block = embed_keyed(true, opts, styles, keyed);
        } else {
          let opts = embed_mode.options;
          let styles = embed_mode.styles;
          _block = embed_keyed(false, opts, styles, keyed);
        }
        let keyed_html = _block;
        let children_list = $list.map(keyed_html, (pair) => { return pair[1]; });
        return $element.element(node_name, attrs, children_list);
      }
    };
    let _block;
    if (node instanceof Generic) {
      _block = create_node("div", attributes);
    } else if (node instanceof NodeName) {
      let node_name = node[0];
      _block = create_node(node_name, attributes);
    } else {
      let node_name = node.outer;
      let internal = node.inner;
      _block = $element.element(
        node_name,
        attributes,
        toList([
          create_node(
            internal,
            toList([$attribute.class$(($classes.any + " ") + $classes.single)]),
          ),
        ]),
      );
    }
    let html = _block;
    if (parent_context instanceof AsRow) {
      let has_width_fill = $flag.present($flag.width_fill, has) && !$flag.present(
        $flag.width_between,
        has,
      );
      if (has_width_fill) {
        return html;
      } else {
        let $ = $flag.present($flag.align_right, has);
        if ($) {
          return $element.element(
            "u",
            toList([
              $attribute.class$(
                $string.join(
                  toList([
                    $classes.any,
                    $classes.single,
                    $classes.container,
                    $classes.content_center_y,
                    $classes.align_container_right,
                  ]),
                  " ",
                ),
              ),
            ]),
            toList([html]),
          );
        } else {
          let $1 = $flag.present($flag.center_x, has);
          if ($1) {
            return $element.element(
              "s",
              toList([
                $attribute.class$(
                  $string.join(
                    toList([
                      $classes.any,
                      $classes.single,
                      $classes.container,
                      $classes.content_center_y,
                      $classes.align_container_center_x,
                    ]),
                    " ",
                  ),
                ),
              ]),
              toList([html]),
            );
          } else {
            return html;
          }
        }
      }
    } else if (parent_context instanceof AsColumn) {
      let has_height_fill = $flag.present($flag.height_fill, has) && !$flag.present(
        $flag.height_between,
        has,
      );
      if (has_height_fill) {
        return html;
      } else {
        let $ = $flag.present($flag.center_y, has);
        if ($) {
          return $element.element(
            "s",
            toList([
              $attribute.class$(
                $string.join(
                  toList([
                    $classes.any,
                    $classes.single,
                    $classes.container,
                    $classes.align_container_center_y,
                  ]),
                  " ",
                ),
              ),
            ]),
            toList([html]),
          );
        } else {
          let $1 = $flag.present($flag.align_bottom, has);
          if ($1) {
            return $element.element(
              "u",
              toList([
                $attribute.class$(
                  $string.join(
                    toList([
                      $classes.any,
                      $classes.single,
                      $classes.container,
                      $classes.align_container_bottom,
                    ]),
                    " ",
                  ),
                ),
              ]),
              toList([html]),
            );
          } else {
            return html;
          }
        }
      }
    } else {
      return html;
    }
  };
}

/**
 * Create a text element that fills available space
 * 
 * @ignore
 */
function text_element_fill(str) {
  let text_element_fill_classes = ((((($classes.any + " ") + $classes.text) + " ") + $classes.width_fill) + " ") + $classes.height_fill;
  return $element.element(
    "div",
    toList([$attribute.class$(text_element_fill_classes)]),
    toList([$element.text(str)]),
  );
}

/**
 * Main element creation function - processes children and builds final element
 */
export function create_element(context, children, rendered) {
  let gather = (acc, child) => {
    let htmls;
    let existing_styles;
    htmls = acc[0];
    existing_styles = acc[1];
    if (child instanceof Unstyled) {
      let html = child[0];
      return [listPrepend(html(context), htmls), existing_styles];
    } else if (child instanceof Styled) {
      let styled_styles = child.styles;
      let html = child.html;
      let _block;
      let $ = $list.is_empty(existing_styles);
      if ($) {
        _block = styled_styles;
      } else {
        _block = $list.append(styled_styles, existing_styles);
      }
      let new_styles = _block;
      return [listPrepend(html(new NoStyleSheet(), context), htmls), new_styles];
    } else if (child instanceof Text) {
      let str = child[0];
      let _block;
      if (context instanceof AsEl) {
        _block = text_element_fill(str);
      } else {
        _block = text_element(str);
      }
      let text_elem = _block;
      return [listPrepend(text_elem, htmls), existing_styles];
    } else {
      return [htmls, existing_styles];
    }
  };
  let gather_keyed = (acc, keyed_child) => {
    let key;
    let child;
    key = keyed_child[0];
    child = keyed_child[1];
    let htmls;
    let existing_styles;
    htmls = acc[0];
    existing_styles = acc[1];
    if (child instanceof Unstyled) {
      let html = child[0];
      return [listPrepend([key, html(context)], htmls), existing_styles];
    } else if (child instanceof Styled) {
      let styled_styles = child.styles;
      let html = child.html;
      let _block;
      let $ = $list.is_empty(existing_styles);
      if ($) {
        _block = styled_styles;
      } else {
        _block = $list.append(styled_styles, existing_styles);
      }
      let new_styles = _block;
      return [
        listPrepend([key, html(new NoStyleSheet(), context)], htmls),
        new_styles,
      ];
    } else if (child instanceof Text) {
      let str = child[0];
      let _block;
      if (context instanceof AsEl) {
        _block = text_element_fill(str);
      } else {
        _block = text_element(str);
      }
      let text_elem = _block;
      return [listPrepend([key, text_elem], htmls), existing_styles];
    } else {
      return [htmls, existing_styles];
    }
  };
  if (children instanceof Unkeyed) {
    let unkeyed_children = children[0];
    let $ = $list.fold_right(unkeyed_children, [toList([]), toList([])], gather);
    let unkeyed;
    let styles;
    unkeyed = $[0];
    styles = $[1];
    let _block;
    let $1 = $list.is_empty(styles);
    if ($1) {
      _block = rendered.styles;
    } else {
      _block = $list.append(rendered.styles, styles);
    }
    let new_styles = _block;
    if (new_styles instanceof $Empty) {
      return new Unstyled(
        finalize_node(
          rendered.has,
          rendered.node,
          rendered.attributes,
          new Unkeyed(add_children(unkeyed, rendered.children)),
          new NoStyleSheet(),
        ),
      );
    } else {
      let all_styles = new_styles;
      return new Styled(
        all_styles,
        (embed_style, layout_ctx) => {
          return finalize_node(
            rendered.has,
            rendered.node,
            rendered.attributes,
            new Unkeyed(add_children(unkeyed, rendered.children)),
            embed_style,
          )(layout_ctx);
        },
      );
    }
  } else {
    let keyed_children = children[0];
    let $ = $list.fold_right(
      keyed_children,
      [toList([]), toList([])],
      gather_keyed,
    );
    let keyed;
    let styles;
    keyed = $[0];
    styles = $[1];
    let _block;
    let $1 = $list.is_empty(styles);
    if ($1) {
      _block = rendered.styles;
    } else {
      _block = $list.append(rendered.styles, styles);
    }
    let new_styles = _block;
    if (new_styles instanceof $Empty) {
      return new Unstyled(
        finalize_node(
          rendered.has,
          rendered.node,
          rendered.attributes,
          new Keyed(
            add_keyed_children("nearby-element-pls", keyed, rendered.children),
          ),
          new NoStyleSheet(),
        ),
      );
    } else {
      let all_styles = new_styles;
      return new Styled(
        all_styles,
        (embed_style, layout_ctx) => {
          return finalize_node(
            rendered.has,
            rendered.node,
            rendered.attributes,
            new Keyed(
              add_keyed_children("nearby-element-pls", keyed, rendered.children),
            ),
            embed_style,
          )(layout_ctx);
        },
      );
    }
  }
}

/**
 * Create an element with given context, node, attributes, and children
 */
export function element(context, node, attributes, children) {
  let reversed_attrs = $list.reverse(attributes);
  let gathered = gather_attr_recursive(
    context_classes(context),
    node,
    $flag.none,
    new Untransformed(),
    toList([]),
    toList([]),
    new NoNearbyChildren(),
    reversed_attrs,
  );
  return create_element(context, children, gathered);
}

/**
 * Create a text element with default classes
 * 
 * @ignore
 */
function text_element(str) {
  let text_element_classes = ((((($classes.any + " ") + $classes.text) + " ") + $classes.width_content) + " ") + $classes.height_content;
  return $element.element(
    "div",
    toList([$attribute.class$(text_element_classes)]),
    toList([$element.text(str)]),
  );
}

/**
 * Create a nearby element wrapper
 * 
 * @ignore
 */
function nearby_element(location, elem) {
  let _block;
  if (location instanceof Above) {
    _block = $string.join(
      toList([$classes.nearby, $classes.single, $classes.above]),
      " ",
    );
  } else if (location instanceof Below) {
    _block = $string.join(
      toList([$classes.nearby, $classes.single, $classes.below]),
      " ",
    );
  } else if (location instanceof OnRight) {
    _block = $string.join(
      toList([$classes.nearby, $classes.single, $classes.on_right]),
      " ",
    );
  } else if (location instanceof OnLeft) {
    _block = $string.join(
      toList([$classes.nearby, $classes.single, $classes.on_left]),
      " ",
    );
  } else if (location instanceof InFront) {
    _block = $string.join(
      toList([$classes.nearby, $classes.single, $classes.in_front]),
      " ",
    );
  } else {
    _block = $string.join(
      toList([$classes.nearby, $classes.single, $classes.behind]),
      " ",
    );
  }
  let class_name = _block;
  return $element.element(
    "div",
    toList([$attribute.class$(class_name)]),
    toList([
      (() => {
        if (elem instanceof Unstyled) {
          let html = elem[0];
          return html(new AsEl());
        } else if (elem instanceof Styled) {
          let html = elem.html;
          return html(new NoStyleSheet(), new AsEl());
        } else if (elem instanceof Text) {
          let str = elem[0];
          return text_element(str);
        } else {
          return $element.text("");
        }
      })(),
    ]),
  );
}

/**
 * Add a nearby element to the children
 * 
 * @ignore
 */
function add_nearby_element(location, elem, existing) {
  let nearby = nearby_element(location, elem);
  if (existing instanceof NoNearbyChildren) {
    if (location instanceof Behind) {
      return new ChildrenBehind(toList([nearby]));
    } else {
      return new ChildrenInFront(toList([nearby]));
    }
  } else if (existing instanceof ChildrenBehind) {
    let existing_behind = existing[0];
    if (location instanceof Behind) {
      return new ChildrenBehind(listPrepend(nearby, existing_behind));
    } else {
      return new ChildrenBehindAndInFront(existing_behind, toList([nearby]));
    }
  } else if (existing instanceof ChildrenInFront) {
    let existing_in_front = existing[0];
    if (location instanceof Behind) {
      return new ChildrenBehindAndInFront(toList([nearby]), existing_in_front);
    } else {
      return new ChildrenInFront(listPrepend(nearby, existing_in_front));
    }
  } else {
    let existing_behind = existing.behind;
    let existing_in_front = existing.in_front;
    if (location instanceof Behind) {
      return new ChildrenBehindAndInFront(
        listPrepend(nearby, existing_behind),
        existing_in_front,
      );
    } else {
      return new ChildrenBehindAndInFront(
        existing_behind,
        listPrepend(nearby, existing_in_front),
      );
    }
  }
}

/**
 * Recursively gather attributes and build the final gathered state
 * This is the main workhorse function that processes all attributes
 */
export function gather_attr_recursive(
  loop$classes,
  loop$node,
  loop$has,
  loop$transform,
  loop$styles,
  loop$attrs,
  loop$children,
  loop$element_attrs
) {
  while (true) {
    let classes = loop$classes;
    let node = loop$node;
    let has = loop$has;
    let transform = loop$transform;
    let styles = loop$styles;
    let attrs = loop$attrs;
    let children = loop$children;
    let element_attrs = loop$element_attrs;
    if (element_attrs instanceof $Empty) {
      let $ = transform_class(transform);
      if ($ instanceof $option.Some) {
        let class$ = $[0];
        return new Gathered(
          node,
          listPrepend($attribute.class$((classes + " ") + class$), attrs),
          listPrepend(new Transform(transform), styles),
          children,
          has,
        );
      } else {
        return new Gathered(
          node,
          listPrepend($attribute.class$(classes), attrs),
          styles,
          children,
          has,
        );
      }
    } else {
      let attr = element_attrs.head;
      let remaining = element_attrs.tail;
      if (attr instanceof NoAttribute) {
        loop$classes = classes;
        loop$node = node;
        loop$has = has;
        loop$transform = transform;
        loop$styles = styles;
        loop$attrs = attrs;
        loop$children = children;
        loop$element_attrs = remaining;
      } else if (attr instanceof Attr) {
        let actual_attribute = attr[0];
        loop$classes = classes;
        loop$node = node;
        loop$has = has;
        loop$transform = transform;
        loop$styles = styles;
        loop$attrs = listPrepend(actual_attribute, attrs);
        loop$children = children;
        loop$element_attrs = remaining;
      } else if (attr instanceof Describe) {
        let description = attr[0];
        if (description instanceof Main) {
          loop$classes = classes;
          loop$node = add_node_name("main", node);
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else if (description instanceof Navigation) {
          loop$classes = classes;
          loop$node = add_node_name("nav", node);
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else if (description instanceof ContentInfo) {
          loop$classes = classes;
          loop$node = add_node_name("footer", node);
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else if (description instanceof Complementary) {
          loop$classes = classes;
          loop$node = add_node_name("aside", node);
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else if (description instanceof Heading) {
          let i = description[0];
          let $ = i <= 1;
          if ($) {
            loop$classes = classes;
            loop$node = add_node_name("h1", node);
            loop$has = has;
            loop$transform = transform;
            loop$styles = styles;
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          } else {
            let $1 = i < 7;
            if ($1) {
              loop$classes = classes;
              loop$node = add_node_name("h" + $int.to_string(i), node);
              loop$has = has;
              loop$transform = transform;
              loop$styles = styles;
              loop$attrs = attrs;
              loop$children = children;
              loop$element_attrs = remaining;
            } else {
              loop$classes = classes;
              loop$node = add_node_name("h6", node);
              loop$has = has;
              loop$transform = transform;
              loop$styles = styles;
              loop$attrs = attrs;
              loop$children = children;
              loop$element_attrs = remaining;
            }
          }
        } else if (description instanceof Label) {
          let label = description[0];
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = listPrepend(
            $attribute.attribute("aria-label", label),
            attrs,
          );
          loop$children = children;
          loop$element_attrs = remaining;
        } else if (description instanceof LivePolite) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = listPrepend(
            $attribute.attribute("aria-live", "polite"),
            attrs,
          );
          loop$children = children;
          loop$element_attrs = remaining;
        } else if (description instanceof LiveAssertive) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = listPrepend(
            $attribute.attribute("aria-live", "assertive"),
            attrs,
          );
          loop$children = children;
          loop$element_attrs = remaining;
        } else if (description instanceof Button) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = listPrepend(
            $attribute.attribute("role", "button"),
            attrs,
          );
          loop$children = children;
          loop$element_attrs = remaining;
        } else {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        }
      } else if (attr instanceof Class) {
        let flag_val = attr.flag;
        let exact_class_name = attr.class;
        let $ = $flag.present(flag_val, has);
        if ($) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else {
          loop$classes = (exact_class_name + " ") + classes;
          loop$node = node;
          loop$has = $flag.add(flag_val, has);
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        }
      } else if (attr instanceof StyleClass) {
        let flag_val = attr.flag;
        let style_val = attr.style;
        let $ = $flag.present(flag_val, has);
        if ($) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else {
          let $1 = skippable(flag_val, style_val);
          if ($1) {
            loop$classes = (get_style_name(style_val) + " ") + classes;
            loop$node = node;
            loop$has = $flag.add(flag_val, has);
            loop$transform = transform;
            loop$styles = styles;
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          } else {
            loop$classes = (get_style_name(style_val) + " ") + classes;
            loop$node = node;
            loop$has = $flag.add(flag_val, has);
            loop$transform = transform;
            loop$styles = listPrepend(style_val, styles);
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          }
        }
      } else if (attr instanceof AlignY) {
        let y = attr[0];
        let $ = $flag.present($flag.y_align, has);
        if ($) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else {
          let _block;
          if (y instanceof CenterY) {
            _block = $flag.add($flag.center_y, $flag.add($flag.y_align, has));
          } else if (y instanceof Bottom) {
            _block = $flag.add(
              $flag.align_bottom,
              $flag.add($flag.y_align, has),
            );
          } else {
            _block = $flag.add($flag.y_align, has);
          }
          let new_flags = _block;
          loop$classes = (align_y_name(y) + " ") + classes;
          loop$node = node;
          loop$has = new_flags;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        }
      } else if (attr instanceof AlignX) {
        let x = attr[0];
        let $ = $flag.present($flag.x_align, has);
        if ($) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else {
          let _block;
          if (x instanceof CenterX) {
            _block = $flag.add($flag.center_x, $flag.add($flag.x_align, has));
          } else if (x instanceof Right) {
            _block = $flag.add($flag.align_right, $flag.add($flag.x_align, has));
          } else {
            _block = $flag.add($flag.x_align, has);
          }
          let new_flags = _block;
          loop$classes = (align_x_name(x) + " ") + classes;
          loop$node = node;
          loop$has = new_flags;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        }
      } else if (attr instanceof Width) {
        let width = attr[0];
        let $ = $flag.present($flag.width, has);
        if ($) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else {
          if (width instanceof Px) {
            let px = width[0];
            loop$classes = ((($classes.width_exact + " width-px-") + $int.to_string(
              px,
            )) + " ") + classes;
            loop$node = node;
            loop$has = $flag.add($flag.width, has);
            loop$transform = transform;
            loop$styles = listPrepend(
              new Single(
                "width-px-" + $int.to_string(px),
                "width",
                $int.to_string(px) + "px",
              ),
              styles,
            );
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          } else if (width instanceof Content) {
            loop$classes = (classes + " ") + $classes.width_content;
            loop$node = node;
            loop$has = $flag.add(
              $flag.width_content,
              $flag.add($flag.width, has),
            );
            loop$transform = transform;
            loop$styles = styles;
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          } else if (width instanceof Fill) {
            let portion = width.portion;
            let $1 = portion === 1;
            if ($1) {
              loop$classes = (classes + " ") + $classes.width_fill;
              loop$node = node;
              loop$has = $flag.add(
                $flag.width_fill,
                $flag.add($flag.width, has),
              );
              loop$transform = transform;
              loop$styles = styles;
              loop$attrs = attrs;
              loop$children = children;
              loop$element_attrs = remaining;
            } else {
              loop$classes = (((classes + " ") + $classes.width_fill_portion) + " width-fill-") + $int.to_string(
                portion,
              );
              loop$node = node;
              loop$has = $flag.add(
                $flag.width_fill,
                $flag.add($flag.width, has),
              );
              loop$transform = transform;
              loop$styles = listPrepend(
                new Single(
                  ((($classes.any + ".") + $classes.row) + " > ") + $style.dot(
                    "width-fill-" + $int.to_string(portion),
                  ),
                  "flex-grow",
                  $int.to_string(portion * 100_000),
                ),
                styles,
              );
              loop$attrs = attrs;
              loop$children = children;
              loop$element_attrs = remaining;
            }
          } else {
            let $1 = render_width(width);
            let add_to_flags;
            let new_class;
            let new_styles;
            add_to_flags = $1[0];
            new_class = $1[1];
            new_styles = $1[2];
            loop$classes = (classes + " ") + new_class;
            loop$node = node;
            loop$has = $flag.merge(add_to_flags, $flag.add($flag.width, has));
            loop$transform = transform;
            loop$styles = $list.append(new_styles, styles);
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          }
        }
      } else if (attr instanceof Height) {
        let height = attr[0];
        let $ = $flag.present($flag.height, has);
        if ($) {
          loop$classes = classes;
          loop$node = node;
          loop$has = has;
          loop$transform = transform;
          loop$styles = styles;
          loop$attrs = attrs;
          loop$children = children;
          loop$element_attrs = remaining;
        } else {
          if (height instanceof Px) {
            let px = height[0];
            let val = $int.to_string(px) + "px";
            let name = "height-px-" + val;
            loop$classes = ((($classes.height_exact + " ") + name) + " ") + classes;
            loop$node = node;
            loop$has = $flag.add($flag.height, has);
            loop$transform = transform;
            loop$styles = listPrepend(new Single(name, "height", val), styles);
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          } else if (height instanceof Content) {
            loop$classes = ($classes.height_content + " ") + classes;
            loop$node = node;
            loop$has = $flag.add(
              $flag.height_content,
              $flag.add($flag.height, has),
            );
            loop$transform = transform;
            loop$styles = styles;
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          } else if (height instanceof Fill) {
            let portion = height.portion;
            let $1 = portion === 1;
            if ($1) {
              loop$classes = ($classes.height_fill + " ") + classes;
              loop$node = node;
              loop$has = $flag.add(
                $flag.height_fill,
                $flag.add($flag.height, has),
              );
              loop$transform = transform;
              loop$styles = styles;
              loop$attrs = attrs;
              loop$children = children;
              loop$element_attrs = remaining;
            } else {
              loop$classes = (((classes + " ") + $classes.height_fill_portion) + " height-fill-") + $int.to_string(
                portion,
              );
              loop$node = node;
              loop$has = $flag.add(
                $flag.height_fill,
                $flag.add($flag.height, has),
              );
              loop$transform = transform;
              loop$styles = listPrepend(
                new Single(
                  ((($classes.any + ".") + $classes.column) + " > ") + $style.dot(
                    "height-fill-" + $int.to_string(portion),
                  ),
                  "flex-grow",
                  $int.to_string(portion * 100_000),
                ),
                styles,
              );
              loop$attrs = attrs;
              loop$children = children;
              loop$element_attrs = remaining;
            }
          } else {
            let $1 = render_height(height);
            let add_to_flags;
            let new_class;
            let new_styles;
            add_to_flags = $1[0];
            new_class = $1[1];
            new_styles = $1[2];
            loop$classes = (classes + " ") + new_class;
            loop$node = node;
            loop$has = $flag.merge(add_to_flags, $flag.add($flag.height, has));
            loop$transform = transform;
            loop$styles = $list.append(new_styles, styles);
            loop$attrs = attrs;
            loop$children = children;
            loop$element_attrs = remaining;
          }
        }
      } else if (attr instanceof Nearby) {
        let location = attr.location;
        let elem = attr.element;
        let _block;
        if (elem instanceof Unstyled) {
          _block = styles;
        } else if (elem instanceof Styled) {
          let styled_styles = elem.styles;
          _block = $list.append(styles, styled_styles);
        } else if (elem instanceof Text) {
          _block = styles;
        } else {
          _block = styles;
        }
        let new_styles = _block;
        loop$classes = classes;
        loop$node = node;
        loop$has = has;
        loop$transform = transform;
        loop$styles = new_styles;
        loop$attrs = attrs;
        loop$children = add_nearby_element(location, elem, children);
        loop$element_attrs = remaining;
      } else {
        let flag_val = attr.flag;
        let component = attr.component;
        loop$classes = classes;
        loop$node = node;
        loop$has = $flag.add(flag_val, has);
        loop$transform = compose_transformation(transform, component);
        loop$styles = styles;
        loop$attrs = attrs;
        loop$children = children;
        loop$element_attrs = remaining;
      }
    }
  }
}

/**
 * AsRow layout context
 */
export function as_row() {
  return new AsRow();
}

/**
 * AsColumn layout context
 */
export function as_column() {
  return new AsColumn();
}

/**
 * AsEl layout context
 */
export function as_el() {
  return new AsEl();
}

/**
 * AsGrid layout context
 */
export function as_grid() {
  return new AsGrid();
}

/**
 * AsParagraph layout context
 */
export function as_paragraph() {
  return new AsParagraph();
}

/**
 * AsTextColumn layout context
 */
export function as_text_column() {
  return new AsTextColumn();
}

/**
 * Get the html class string
 */
export function html_class_string() {
  return $classes.root;
}

/**
 * Default focus style
 */
export function focus_default_style() {
  return new FocusStyle(
    new $option.None(),
    new $option.Some(
      new Shadow(new Rgba(155.0 / 255.0, 203.0 / 255.0, 1.0, 1.0), [0, 0], 0, 3),
    ),
    new $option.None(),
  );
}

/**
 * Default option record
 */
export function default_options() {
  return new OptionRecord(new AllowHover(), focus_default_style(), new Layout());
}

/**
 * Convert list of options to option record
 */
export function options_to_record(options) {
  let initial = [new $option.None(), new $option.None(), new $option.None()];
  let $ = $list.fold(
    options,
    initial,
    (acc, opt) => {
      let h;
      let f;
      let m;
      h = acc[0];
      f = acc[1];
      m = acc[2];
      if (opt instanceof HoverOption) {
        let hoverable = opt[0];
        if (h instanceof $option.Some) {
          return acc;
        } else {
          return [new $option.Some(hoverable), f, m];
        }
      } else if (opt instanceof FocusStyleOption) {
        let focus_style = opt[0];
        if (f instanceof $option.Some) {
          return acc;
        } else {
          return [h, new $option.Some(focus_style), m];
        }
      } else {
        let render_mode = opt[0];
        if (m instanceof $option.Some) {
          return acc;
        } else {
          return [h, f, new $option.Some(render_mode)];
        }
      }
    },
  );
  let hover_opt;
  let focus_opt;
  let mode_opt;
  hover_opt = $[0];
  focus_opt = $[1];
  mode_opt = $[2];
  return new OptionRecord(
    $option.unwrap(hover_opt, new AllowHover()),
    $option.unwrap(focus_opt, focus_default_style()),
    $option.unwrap(mode_opt, new Layout()),
  );
}

/**
 * No stylesheet embed mode
 */
export function no_style_sheet() {
  return new NoStyleSheet();
}

/**
 * Get generic div node name
 */
export function div() {
  return new Generic();
}

/**
 * Create an unstyled element
 */
export function unstyled(html) {
  return new Unstyled((_) => { return html; });
}

/**
 * Map a function over element messages
 */
export function map(map_fn, el) {
  if (el instanceof Unstyled) {
    let html = el[0];
    return new Unstyled(
      (context) => { return $element.map(html(context), map_fn); },
    );
  } else if (el instanceof Styled) {
    let styles = el.styles;
    let html = el.html;
    return new Styled(
      styles,
      (add, context) => { return $element.map(html(add, context), map_fn); },
    );
  } else if (el instanceof Text) {
    return el;
  } else {
    return el;
  }
}

/**
 * Map a function over attribute messages  
 * Note: This has limitations with Attr() case due to Lustre's attribute system
 */
export function map_attr(map_fn, attr) {
  if (attr instanceof NoAttribute) {
    return attr;
  } else if (attr instanceof Attr) {
    return new NoAttribute();
  } else if (attr instanceof Describe) {
    return attr;
  } else if (attr instanceof Class) {
    return attr;
  } else if (attr instanceof StyleClass) {
    return attr;
  } else if (attr instanceof AlignY) {
    return attr;
  } else if (attr instanceof AlignX) {
    return attr;
  } else if (attr instanceof Width) {
    return attr;
  } else if (attr instanceof Height) {
    return attr;
  } else if (attr instanceof Nearby) {
    let location = attr.location;
    let elem = attr.element;
    return new Nearby(location, map(map_fn, elem));
  } else {
    return attr;
  }
}

/**
 * Render font class name
 */
export function render_font_class_name(families) {
  let _pipe = families;
  let _pipe$1 = $list.map(
    _pipe,
    (font) => {
      if (font instanceof Serif) {
        return "serif";
      } else if (font instanceof SansSerif) {
        return "sans-serif";
      } else if (font instanceof Monospace) {
        return "monospace";
      } else if (font instanceof Typeface) {
        let name = font[0];
        let _pipe$1 = name;
        let _pipe$2 = $string.lowercase(_pipe$1);
        let _pipe$3 = $string.split(_pipe$2, " ");
        return $string.join(_pipe$3, "-");
      } else if (font instanceof ImportFont) {
        let name = font.name;
        let _pipe$1 = name;
        let _pipe$2 = $string.lowercase(_pipe$1);
        let _pipe$3 = $string.split(_pipe$2, " ");
        return $string.join(_pipe$3, "-");
      } else {
        let name = font.name;
        let _pipe$1 = name;
        let _pipe$2 = $string.lowercase(_pipe$1);
        let _pipe$3 = $string.split(_pipe$2, " ");
        return $string.join(_pipe$3, "-");
      }
    },
  );
  return $string.join(_pipe$1, "-");
}

/**
 * Default root styles for the layout
 */
export function root_style() {
  let families = toList([
    new Typeface("Open Sans"),
    new Typeface("Helvetica"),
    new Typeface("Verdana"),
    new SansSerif(),
  ]);
  return toList([
    new StyleClass(
      $flag.bg_color,
      new Colored(
        "bg-" + format_color_class(new Rgba(1.0, 1.0, 1.0, 0.0)),
        "background-color",
        new Rgba(1.0, 1.0, 1.0, 0.0),
      ),
    ),
    new StyleClass(
      $flag.font_color,
      new Colored(
        "fc-" + format_color_class(new Rgba(0.0, 0.0, 0.0, 1.0)),
        "color",
        new Rgba(0.0, 0.0, 0.0, 1.0),
      ),
    ),
    new StyleClass($flag.font_size, new FontSize(20)),
    new StyleClass(
      $flag.font_family,
      new FontFamily(render_font_class_name(families), families),
    ),
  ]);
}

/**
 * Convert an Element to HTML with the given embed style
 * 
 * @ignore
 */
function to_html(embed_style, elem) {
  if (elem instanceof Unstyled) {
    let html = elem[0];
    return html(new AsEl());
  } else if (elem instanceof Styled) {
    let styles = elem.styles;
    let html = elem.html;
    let _block;
    if (embed_style instanceof NoStyleSheet) {
      _block = embed_style;
    } else if (embed_style instanceof StaticRootAndDynamic) {
      let opts = embed_style.options;
      _block = new StaticRootAndDynamic(opts, styles);
    } else {
      let opts = embed_style.options;
      _block = new OnlyDynamic(opts, styles);
    }
    let final_embed = _block;
    return html(final_embed, new AsEl());
  } else if (elem instanceof Text) {
    let text = elem[0];
    return $element.text(text);
  } else {
    return $element.none();
  }
}

/**
 * Render the root element with options and attributes
 *
 * This is the main function to convert an Element to HTML, typically called by layout()
 */
export function render_root(option_list, attributes, child) {
  let options = options_to_record(option_list);
  let _block;
  let $ = options.mode;
  if ($ instanceof NoStaticStyleSheet) {
    _block = new OnlyDynamic(options, toList([]));
  } else {
    _block = new StaticRootAndDynamic(options, toList([]));
  }
  let embed_style = _block;
  let root_element = element(
    new AsEl(),
    new Generic(),
    attributes,
    new Unkeyed(toList([child])),
  );
  return to_html(embed_style, root_element);
}

/**
 * Add an attribute conditionally
 */
export function add_when(condition, attr, to) {
  if (condition) {
    return listPrepend(attr, to);
  } else {
    return to;
  }
}

/**
 * Check if a length is Content
 */
export function is_content(loop$len) {
  while (true) {
    let len = loop$len;
    if (len instanceof Content) {
      return true;
    } else if (len instanceof Min) {
      let l = len.length;
      loop$len = l;
    } else if (len instanceof Max) {
      let l = len.length;
      loop$len = l;
    } else {
      return false;
    }
  }
}

/**
 * Filter attributes to remove duplicates
 */
export function filter(attrs) {
  let $ = $list.fold_right(
    attrs,
    [toList([]), $set.new$()],
    (acc, x) => {
      let found;
      let has;
      found = acc[0];
      has = acc[1];
      if (x instanceof NoAttribute) {
        return [found, has];
      } else if (x instanceof Attr) {
        return [listPrepend(x, found), has];
      } else if (x instanceof Describe) {
        let $1 = $set.contains(has, "described");
        if ($1) {
          return [found, has];
        } else {
          return [listPrepend(x, found), $set.insert(has, "described")];
        }
      } else if (x instanceof Class) {
        return [listPrepend(x, found), has];
      } else if (x instanceof StyleClass) {
        return [listPrepend(x, found), has];
      } else if (x instanceof AlignY) {
        let $1 = $set.contains(has, "align-y");
        if ($1) {
          return [found, has];
        } else {
          return [listPrepend(x, found), $set.insert(has, "align-y")];
        }
      } else if (x instanceof AlignX) {
        let $1 = $set.contains(has, "align-x");
        if ($1) {
          return [found, has];
        } else {
          return [listPrepend(x, found), $set.insert(has, "align-x")];
        }
      } else if (x instanceof Width) {
        let $1 = $set.contains(has, "width");
        if ($1) {
          return [found, has];
        } else {
          return [listPrepend(x, found), $set.insert(has, "width")];
        }
      } else if (x instanceof Height) {
        let $1 = $set.contains(has, "height");
        if ($1) {
          return [found, has];
        } else {
          return [listPrepend(x, found), $set.insert(has, "height")];
        }
      } else if (x instanceof Nearby) {
        return [listPrepend(x, found), has];
      } else {
        let $1 = $set.contains(has, "transform");
        if ($1) {
          return [found, has];
        } else {
          return [listPrepend(x, found), $set.insert(has, "transform")];
        }
      }
    },
  );
  let found;
  found = $[0];
  return found;
}

/**
 * Get attributes matching a predicate
 */
export function get(attrs, is_attr) {
  let _pipe = attrs;
  let _pipe$1 = filter(_pipe);
  return $list.fold_right(
    _pipe$1,
    toList([]),
    (found, x) => {
      let $ = is_attr(x);
      if ($) {
        return listPrepend(x, found);
      } else {
        return found;
      }
    },
  );
}

/**
 * Extract spacing from attributes
 */
export function get_spacing(attrs, default$) {
  let _pipe = attrs;
  let _pipe$1 = $list.fold_right(
    _pipe,
    new $option.None(),
    (acc, attr) => {
      if (acc instanceof $option.Some) {
        return acc;
      } else {
        if (attr instanceof StyleClass) {
          let $ = attr.style;
          if ($ instanceof SpacingStyle) {
            let x = $.x;
            let y = $.y;
            return new $option.Some([x, y]);
          } else {
            return new $option.None();
          }
        } else {
          return new $option.None();
        }
      }
    },
  );
  return $option.unwrap(_pipe$1, default$);
}

/**
 * Extract width from attributes
 */
export function get_width(attrs) {
  let _pipe = attrs;
  return $list.fold_right(
    _pipe,
    new $option.None(),
    (acc, attr) => {
      if (acc instanceof $option.Some) {
        return acc;
      } else {
        if (attr instanceof Width) {
          let len = attr[0];
          return new $option.Some(len);
        } else {
          return new $option.None();
        }
      }
    },
  );
}

/**
 * Extract height from attributes
 */
export function get_height(attrs) {
  let _pipe = attrs;
  return $list.fold_right(
    _pipe,
    new $option.None(),
    (acc, attr) => {
      if (acc instanceof $option.Some) {
        return acc;
      } else {
        if (attr instanceof Height) {
          let len = attr[0];
          return new $option.Some(len);
        } else {
          return new $option.None();
        }
      }
    },
  );
}

/**
 * Extract spacing and padding from attributes
 */
export function extract_spacing_and_padding(attrs) {
  return $list.fold_right(
    attrs,
    [new $option.None(), new $option.None()],
    (acc, attr) => {
      let pad;
      let spacing;
      pad = acc[0];
      spacing = acc[1];
      return [
        (() => {
          if (pad instanceof $option.Some) {
            return pad;
          } else {
            if (attr instanceof StyleClass) {
              let $ = attr.style;
              if ($ instanceof PaddingStyle) {
                let name = $.class;
                let t = $.top;
                let r = $.right;
                let b = $.bottom;
                let l = $.left;
                return new $option.Some(new Padding(name, t, r, b, l));
              } else {
                return new $option.None();
              }
            } else {
              return new $option.None();
            }
          }
        })(),
        (() => {
          if (spacing instanceof $option.Some) {
            return spacing;
          } else {
            if (attr instanceof StyleClass) {
              let $ = attr.style;
              if ($ instanceof SpacingStyle) {
                let name = $.class;
                let x = $.x;
                let y = $.y;
                return new $option.Some(new Spaced(name, x, y));
              } else {
                return new $option.None();
              }
            } else {
              return new $option.None();
            }
          }
        })(),
      ];
    },
  );
}

/**
 * Only extract styles from attributes
 */
export function only_styles(attrs) {
  return $list.fold_right(
    attrs,
    toList([]),
    (acc, attr) => {
      if (attr instanceof StyleClass) {
        let style = attr.style;
        return listPrepend(style, acc);
      } else {
        return acc;
      }
    },
  );
}

/**
 * Reduce styles recursively (removes duplicates while preserving order)
 */
export function reduce_styles_recursive(loop$cache, loop$found, loop$styles) {
  while (true) {
    let cache = loop$cache;
    let found = loop$found;
    let styles = loop$styles;
    if (styles instanceof $Empty) {
      return found;
    } else {
      let head = styles.head;
      let remaining = styles.tail;
      let style_name = get_style_name(head);
      let $ = $set.contains(cache, style_name);
      if ($) {
        loop$cache = cache;
        loop$found = found;
        loop$styles = remaining;
      } else {
        loop$cache = $set.insert(cache, style_name);
        loop$found = listPrepend(head, found);
        loop$styles = remaining;
      }
    }
  }
}

/**
 * Get variant name for class generation
 */
export function variant_name(variant) {
  if (variant instanceof VariantActive) {
    let name = variant[0];
    return name;
  } else if (variant instanceof VariantOff) {
    let name = variant[0];
    return name + "-0";
  } else {
    let name = variant.name;
    let index = variant.index;
    return (name + "-") + $int.to_string(index);
  }
}

/**
 * Get box shadow class name
 */
export function box_shadow_class(shadow) {
  let color;
  let offset;
  let blur;
  let size;
  color = shadow.color;
  offset = shadow.offset;
  blur = shadow.blur;
  size = shadow.size;
  let x;
  let y;
  x = offset[0];
  y = offset[1];
  return (((((((("box-shadow-" + $int.to_string(x)) + "-") + $int.to_string(y)) + "-") + $int.to_string(
    blur,
  )) + "-") + $int.to_string(size)) + "-") + format_color_class(color);
}

/**
 * Get text shadow class name
 */
export function text_shadow_class(shadow) {
  let color;
  let offset;
  let blur;
  let size;
  color = shadow.color;
  offset = shadow.offset;
  blur = shadow.blur;
  size = shadow.size;
  let x;
  let y;
  x = offset[0];
  y = offset[1];
  return (((((((("text-shadow-" + $int.to_string(x)) + "-") + $int.to_string(y)) + "-") + $int.to_string(
    blur,
  )) + "-") + $int.to_string(size)) + "-") + format_color_class(color);
}

/**
 * Padding class name for integer values
 */
export function padding_name(top, right, bottom, left) {
  return (((((("pad-" + $int.to_string(top)) + "-") + $int.to_string(right)) + "-") + $int.to_string(
    bottom,
  )) + "-") + $int.to_string(left);
}

/**
 * Get the untransformed transformation
 */
export function untransformed() {
  return new Untransformed();
}

/**
 * Create an HTML class attribute
 */
export function html_class_attr(classes) {
  return new Attr($attribute.class$(classes));
}

/**
 * Reduce recursive helper (for backwards compat)
 */
export function reduce_recursive(loop$found, loop$styles) {
  while (true) {
    let found = loop$found;
    let styles = loop$styles;
    if (styles instanceof $Empty) {
      return found;
    } else {
      let $ = styles.tail;
      if ($ instanceof $Empty) {
        let head = styles.head[1];
        return listPrepend(head, found);
      } else {
        let head_name = styles.head[0];
        let head = styles.head[1];
        let remaining = $.tail;
        let other_name = $.head[0];
        let other = $.head[1];
        let $1 = head_name === other_name;
        if ($1) {
          loop$found = found;
          loop$styles = listPrepend([other_name, other], remaining);
        } else {
          loop$found = listPrepend(head, found);
          loop$styles = listPrepend([other_name, other], remaining);
        }
      }
    }
  }
}

/**
 * Tag helper - creates a node name
 */
export function tag(name) {
  return new NodeName(name);
}
