-module(lustre@stylish).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish.gleam").
-export([rgb/3, rgba/4, rgb255/3, rgba255/4, px/1, fill_portion/1, maximum/2, minimum/2, text/1, el/2, row/2, height/1, width/1, wrapped_row/2, column/2, paragraph/2, text_column/2, padding/1, padding_xy/2, padding_each/4, spacing/1, spacing_xy/2, link/2, new_tab_link/2, download/2, image/2, transparent/1, alpha/1, scale/1, rotate/1, move_up/1, move_down/1, move_right/1, move_left/1, above/1, below/1, on_right/1, on_left/1, in_front/1, behind_content/1, layout_with/3, layout/2, html/1, html_attribute/1, map/2, map_attribute/2, mouse_over/1, mouse_down/1, focused/1, classify_device/1, modular/3, explain/1]).
-export_type([link_config/1, image_config/0, layout_option/0, layout_options/0, decoration/1, device_class/0, orientation/0, device/0, explain_reason/0]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " # Lustre Stylish\n"
    "\n"
    " A declarative layout library for Lustre, inspired by elm-ui.\n"
    "\n"
    " Build responsive, accessible layouts with a type-safe API that automatically\n"
    " generates CSS. No more wrestling with stylesheets!\n"
    "\n"
    " ## Quick Start\n"
    "\n"
    " ```gleam\n"
    " import lustre/stylish as el\n"
    " import lustre/stylish/font\n"
    " import lustre/stylish/background\n"
    " import lustre/stylish/border\n"
    "\n"
    " pub fn view() {\n"
    "   el.el([\n"
    "     background.color(el.rgb(0.95, 0.95, 0.95)),\n"
    "     el.padding(20),\n"
    "     border.rounded(8),\n"
    "   ], \n"
    "     el.column([el.spacing(15)], [\n"
    "       el.el([font.size(24), font.bold()], el.text(\"Hello World!\")),\n"
    "       el.paragraph([], [el.text(\"A beautiful layout with zero CSS.\")]),\n"
    "     ])\n"
    "   )\n"
    " }\n"
    " ```\n"
    "\n"
    " ## Core Concepts\n"
    "\n"
    " **Elements** are the building blocks. Use `el`, `row`, `column`, or `paragraph`\n"
    " to create layouts.\n"
    "\n"
    " **Attributes** style elements. Import from submodules like `font`, `border`,\n"
    " and `background` for specific styling needs.\n"
    "\n"
    " **Automatic CSS** - All styles are generated automatically. You never write CSS!\n"
    "\n"
    " ## Available Modules\n"
    "\n"
    " - `lustre_stylish` - Core layout functions (63 functions)\n"
    " - `lustre_stylish/font` - Typography styling (28 functions)\n"
    " - `lustre_stylish/border` - Borders and shadows (15 functions)\n"
    " - `lustre_stylish/background` - Backgrounds and gradients (8 functions)\n"
    " - `lustre_stylish/events` - Event handlers (5 functions)\n"
    " - `lustre_stylish/region` - Accessibility landmarks (8 functions)\n"
    " - `lustre_stylish/keyed` - Efficient list rendering (3 functions)\n"
    " - `lustre_stylish/input` - Form input types (stub - see module docs)\n"
    "\n"
    " **Total: 130+ functions** for building complete UIs\n"
    "\n"
    " ## Basic Elements\n"
    "\n"
    " - `none` - An empty element\n"
    " - `text` - Display a string\n"
    " - `el` - An element that wraps a single child\n"
    "\n"
    " ## Rows and Columns\n"
    "\n"
    " When you want more than one child in an element, you need to be specific\n"
    " about how they will be laid out.\n"
    "\n"
    " - `row` - Layout children horizontally\n"
    " - `wrapped_row` - Horizontal layout that wraps to new lines\n"
    " - `column` - Layout children vertically\n"
    "\n"
    " ## Text Layout\n"
    "\n"
    " - `paragraph` - Text that wraps with spacing between inline elements\n"
    " - `text_column` - Multiple paragraphs with spacing\n"
    "\n"
    " ## Size\n"
    "\n"
    " - `width`, `height` - Set the size of an element\n"
    " - `px` - Size in pixels\n"
    " - `fill` - Fill available space (constant, no `()`)\n"
    " - `fill_portion` - Fill proportionally\n"
    " - `shrink` - Fit to content (constant, no `()`)\n"
    "\n"
    " ## Layout Attributes\n"
    "\n"
    " - `padding` - Space between border and content\n"
    " - `spacing` - Space between children\n"
    " - `center_x`, `center_y` - Center alignment (constants, no `()`)\n"
    " - `align_left`, `align_right`, `align_top`, `align_bottom` - Edge alignment (constants, no `()`)\n"
    "\n"
    " ## Advanced Features\n"
    "\n"
    " - Transformations: `scale`, `rotate`, `move_up`, `move_down`, etc.\n"
    " - Transparency: `transparent`, `alpha`\n"
    " - Scrolling: `scrollbars()`, `scrollbar_x()`, `scrollbar_y()` (functions, need `()`)\n"
    " - Clipping: `clip()`, `clip_x()`, `clip_y()` (functions, need `()`)\n"
    " - Links: `link`, `new_tab_link`, `download`\n"
    " - Images: `image`\n"
    "\n"
    " **Note**: Some helpers are constants (like `fill`, `center_x`) and don't need `()`,\n"
    " while others are functions (like `scrollbars()`, `clip()`) and do need `()`.\n"
    " Check the documentation for each function to see which is which.\n"
    "\n"
).

-type link_config(EQS) :: {link_config,
        binary(),
        lustre@stylish@internal@model:element(EQS)}.

-type image_config() :: {image_config, binary(), binary()}.

-type layout_option() :: no_hover |
    force_hover |
    {focus_style, lustre@stylish@internal@model:focus_style()} |
    no_static_style_sheet.

-type layout_options() :: {layout_options, list(layout_option())}.

-type decoration(EQT) :: {decoration,
        lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EQT)}.

-type device_class() :: phone | tablet | desktop | big_desktop.

-type orientation() :: portrait | landscape.

-type device() :: {device, device_class(), orientation()}.

-type explain_reason() :: layout.

-file("src/lustre/stylish.gleam", 156).
?DOC(
    " Create a color from red, green, and blue channels.\n"
    "\n"
    " Each channel takes a value between 0.0 and 1.0.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " rgb(0.5, 0.2, 0.8)  // Purple\n"
    " ```\n"
).
-spec rgb(float(), float(), float()) -> lustre@stylish@internal@model:color().
rgb(R, G, B) ->
    {rgba, R, G, B, 1.0}.

-file("src/lustre/stylish.gleam", 169).
?DOC(
    " Create a color from red, green, blue, and alpha channels.\n"
    "\n"
    " Each channel takes a value between 0.0 and 1.0.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " rgba(1.0, 0.0, 0.0, 0.5)  // Semi-transparent red\n"
    " ```\n"
).
-spec rgba(float(), float(), float(), float()) -> lustre@stylish@internal@model:color().
rgba(R, G, B, A) ->
    {rgba, R, G, B, A}.

-file("src/lustre/stylish.gleam", 182).
?DOC(
    " Create a color from red, green, and blue channels.\n"
    "\n"
    " Each channel takes a value between 0 and 255.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " rgb255(128, 50, 200)  // Purple\n"
    " ```\n"
).
-spec rgb255(integer(), integer(), integer()) -> lustre@stylish@internal@model:color().
rgb255(Red, Green, Blue) ->
    {rgba,
        erlang:float(Red) / 255.0,
        erlang:float(Green) / 255.0,
        erlang:float(Blue) / 255.0,
        1.0}.

-file("src/lustre/stylish.gleam", 201).
?DOC(
    " Create a color from red, green, blue, and alpha channels.\n"
    "\n"
    " RGB channels take values between 0 and 255.\n"
    " Alpha takes a value between 0.0 and 1.0.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " rgba255(255, 0, 0, 0.5)  // Semi-transparent red\n"
    " ```\n"
).
-spec rgba255(integer(), integer(), integer(), float()) -> lustre@stylish@internal@model:color().
rgba255(Red, Green, Blue, Alpha) ->
    {rgba,
        erlang:float(Red) / 255.0,
        erlang:float(Green) / 255.0,
        erlang:float(Blue) / 255.0,
        Alpha}.

-file("src/lustre/stylish.gleam", 219).
?DOC(
    " A length in pixels.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([width(px(200)), height(px(100))], text(\"Fixed size\"))\n"
    " ```\n"
).
-spec px(integer()) -> lustre@stylish@internal@model:length().
px(Value) ->
    {px, Value}.

-file("src/lustre/stylish.gleam", 253).
?DOC(
    " Fill the available space proportionally.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " row([], [\n"
    "   el([width(fill_portion(2))], text(\"Takes 2/3\")),\n"
    "   el([width(fill_portion(1))], text(\"Takes 1/3\")),\n"
    " ])\n"
    " ```\n"
).
-spec fill_portion(integer()) -> lustre@stylish@internal@model:length().
fill_portion(Portion) ->
    {fill, Portion}.

-file("src/lustre/stylish.gleam", 264).
?DOC(
    " Set a maximum size.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([width(maximum(500, fill))], text(\"Max 500px wide\"))\n"
    " ```\n"
).
-spec maximum(integer(), lustre@stylish@internal@model:length()) -> lustre@stylish@internal@model:length().
maximum(Max, Length) ->
    {max, Max, Length}.

-file("src/lustre/stylish.gleam", 275).
?DOC(
    " Set a minimum size.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([width(minimum(100, shrink))], text(\"At least 100px\"))\n"
    " ```\n"
).
-spec minimum(integer(), lustre@stylish@internal@model:length()) -> lustre@stylish@internal@model:length().
minimum(Min, Length) ->
    {min, Min, Length}.

-file("src/lustre/stylish.gleam", 297).
?DOC(
    " Display a string of text.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " text(\"Hello, world!\")\n"
    " ```\n"
).
-spec text(binary()) -> lustre@stylish@internal@model:element(any()).
text(Content) ->
    {text, Content}.

-file("src/lustre/stylish.gleam", 308).
?DOC(
    " Create an element that wraps a single child.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([padding(20), center_x], text(\"Centered with padding\"))\n"
    " ```\n"
).
-spec el(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ERB)),
    lustre@stylish@internal@model:element(ERB)
) -> lustre@stylish@internal@model:element(ERB).
el(Attributes, Child) ->
    lustre@stylish@internal@model:element(
        as_el,
        generic,
        Attributes,
        {unkeyed, [Child]}
    ).

-file("src/lustre/stylish.gleam", 323).
?DOC(
    " Layout children horizontally.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " row([spacing(10)], [\n"
    "   text(\"First\"),\n"
    "   text(\"Second\"),\n"
    "   text(\"Third\"),\n"
    " ])\n"
    " ```\n"
).
-spec row(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ERG)),
    list(lustre@stylish@internal@model:element(ERG))
) -> lustre@stylish@internal@model:element(ERG).
row(Attributes, Children) ->
    lustre@stylish@internal@model:element(
        as_row,
        generic,
        Attributes,
        {unkeyed, Children}
    ).

-file("src/lustre/stylish.gleam", 457).
?DOC(
    " Set the height of an element.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([height(px(100))], text(\"100px tall\"))\n"
    " el([height(fill)], text(\"Fills available height\"))\n"
    " ```\n"
).
-spec height(lustre@stylish@internal@model:length()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
height(Length) ->
    {height, Length}.

-file("src/lustre/stylish.gleam", 445).
?DOC(
    " Set the width of an element.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([width(px(200))], text(\"200px wide\"))\n"
    " el([width(fill)], text(\"Fills available width\"))\n"
    " ```\n"
).
-spec width(lustre@stylish@internal@model:length()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
width(Length) ->
    {width, Length}.

-file("src/lustre/stylish.gleam", 341).
?DOC(
    " Layout children horizontally, wrapping to new lines when needed.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " wrapped_row([spacing(5)], [\n"
    "   text(\"This\"),\n"
    "   text(\"will\"),\n"
    "   text(\"wrap\"),\n"
    " ])\n"
    " ```\n"
).
-spec wrapped_row(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ERM)),
    list(lustre@stylish@internal@model:element(ERM))
) -> lustre@stylish@internal@model:element(ERM).
wrapped_row(Attributes, Children) ->
    lustre@stylish@internal@model:element(
        as_row,
        generic,
        [{class,
                0,
                <<<<<<<<(<<"cl"/utf8>>)/binary, " "/utf8>>/binary,
                            (<<"ccy"/utf8>>)/binary>>/binary,
                        " "/utf8>>/binary,
                    (<<"wrp"/utf8>>)/binary>>},
            width(content),
            height(content) |
            Attributes],
        {unkeyed, Children}
    ).

-file("src/lustre/stylish.gleam", 376).
?DOC(
    " Layout children vertically.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " column([spacing(10)], [\n"
    "   text(\"First\"),\n"
    "   text(\"Second\"),\n"
    "   text(\"Third\"),\n"
    " ])\n"
    " ```\n"
).
-spec column(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ERS)),
    list(lustre@stylish@internal@model:element(ERS))
) -> lustre@stylish@internal@model:element(ERS).
column(Attributes, Children) ->
    lustre@stylish@internal@model:element(
        as_column,
        generic,
        Attributes,
        {unkeyed, Children}
    ).

-file("src/lustre/stylish.gleam", 401).
?DOC(
    " Text that wraps with spacing between inline elements.\n"
    "\n"
    " This is useful for text with inline elements like links or emphasis.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " paragraph([], [\n"
    "   text(\"This is a \"),\n"
    "   el([font_bold], text(\"bold\")),\n"
    "   text(\" word.\"),\n"
    " ])\n"
    " ```\n"
).
-spec paragraph(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ERY)),
    list(lustre@stylish@internal@model:element(ERY))
) -> lustre@stylish@internal@model:element(ERY).
paragraph(Attributes, Children) ->
    lustre@stylish@internal@model:element(
        as_paragraph,
        generic,
        Attributes,
        {unkeyed, Children}
    ).

-file("src/lustre/stylish.gleam", 423).
?DOC(
    " Multiple paragraphs with spacing between them.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " text_column([spacing(20)], [\n"
    "   paragraph([], [text(\"First paragraph.\")]),\n"
    "   paragraph([], [text(\"Second paragraph.\")]),\n"
    " ])\n"
    " ```\n"
).
-spec text_column(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ESE)),
    list(lustre@stylish@internal@model:element(ESE))
) -> lustre@stylish@internal@model:element(ESE).
text_column(Attributes, Children) ->
    lustre@stylish@internal@model:element(
        as_text_column,
        generic,
        Attributes,
        {unkeyed, Children}
    ).

-file("src/lustre/stylish.gleam", 470).
?DOC(
    " Set padding on all sides.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([padding(20)], text(\"20px padding on all sides\"))\n"
    " ```\n"
).
-spec padding(integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
padding(Value) ->
    P = erlang:float(Value),
    {style_class,
        4,
        {padding_style,
            <<"p-"/utf8, (erlang:integer_to_binary(Value))/binary>>,
            P,
            P,
            P,
            P}}.

-file("src/lustre/stylish.gleam", 485).
?DOC(
    " Set horizontal and vertical padding separately.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([padding_xy(20, 10)], text(\"20px horizontal, 10px vertical\"))\n"
    " ```\n"
).
-spec padding_xy(integer(), integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
padding_xy(X, Y) ->
    case X =:= Y of
        true ->
            P = erlang:float(X),
            {style_class,
                4,
                {padding_style,
                    <<"p-"/utf8, (erlang:integer_to_binary(X))/binary>>,
                    P,
                    P,
                    P,
                    P}};

        false ->
            Px = erlang:float(X),
            Py = erlang:float(Y),
            {style_class,
                4,
                {padding_style,
                    <<<<<<"p-"/utf8, (erlang:integer_to_binary(X))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(Y))/binary>>,
                    Py,
                    Px,
                    Py,
                    Px}}
    end.

-file("src/lustre/stylish.gleam", 520).
?DOC(
    " Set padding on each side independently.\n"
    "\n"
    " Order is: top, right, bottom, left (clockwise from top)\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([padding_each(10, 20, 10, 20)], text(\"Custom padding\"))\n"
    " ```\n"
).
-spec padding_each(integer(), integer(), integer(), integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
padding_each(Top, Right, Bottom, Left) ->
    case ((Top =:= Right) andalso (Top =:= Bottom)) andalso (Top =:= Left) of
        true ->
            P = erlang:float(Top),
            {style_class,
                4,
                {padding_style,
                    <<"p-"/utf8, (erlang:integer_to_binary(Top))/binary>>,
                    P,
                    P,
                    P,
                    P}};

        false ->
            {style_class,
                4,
                {padding_style,
                    lustre@stylish@internal@model:padding_name(
                        Top,
                        Right,
                        Bottom,
                        Left
                    ),
                    erlang:float(Top),
                    erlang:float(Right),
                    erlang:float(Bottom),
                    erlang:float(Left)}}
    end.

-file("src/lustre/stylish.gleam", 560).
?DOC(
    " Set spacing between children.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " row([spacing(10)], [\n"
    "   text(\"First\"),\n"
    "   text(\"Second\"),  // 10px space here\n"
    "   text(\"Third\"),\n"
    " ])\n"
    " ```\n"
).
-spec spacing(integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
spacing(Value) ->
    {style_class,
        8,
        {spacing_style,
            lustre@stylish@internal@model:spacing_name(Value, Value),
            Value,
            Value}}.

-file("src/lustre/stylish.gleam", 574).
?DOC(
    " Set horizontal and vertical spacing separately.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " row([spacing_xy(20, 10)], children)\n"
    " ```\n"
).
-spec spacing_xy(integer(), integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
spacing_xy(X, Y) ->
    {style_class,
        8,
        {spacing_style, lustre@stylish@internal@model:spacing_name(X, Y), X, Y}}.

-file("src/lustre/stylish.gleam", 622).
?DOC(
    " A link element.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " link([center_x], LinkConfig(url: \"https://example.com\", label: text(\"Visit us\")))\n"
    " ```\n"
).
-spec link(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ESY)),
    link_config(ESY)
) -> lustre@stylish@internal@model:element(ESY).
link(Attrs, Config) ->
    lustre@stylish@internal@model:element(
        as_el,
        {node_name, <<"a"/utf8>>},
        [{attr, lustre@attribute:href(erlang:element(2, Config))},
            {attr, lustre@attribute:rel(<<"noopener noreferrer"/utf8>>)},
            width(content),
            height(content),
            {class,
                0,
                <<<<<<<<(<<"ccx"/utf8>>)/binary, " "/utf8>>/binary,
                            (<<"ccy"/utf8>>)/binary>>/binary,
                        " "/utf8>>/binary,
                    (<<"lnk"/utf8>>)/binary>>} |
            Attrs],
        {unkeyed, [erlang:element(3, Config)]}
    ).

-file("src/lustre/stylish.gleam", 655).
?DOC(
    " A link that opens in a new tab.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " new_tab_link([], LinkConfig(url: \"https://example.com\", label: text(\"Open in new tab\")))\n"
    " ```\n"
).
-spec new_tab_link(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ETD)),
    link_config(ETD)
) -> lustre@stylish@internal@model:element(ETD).
new_tab_link(Attrs, Config) ->
    lustre@stylish@internal@model:element(
        as_el,
        {node_name, <<"a"/utf8>>},
        [{attr, lustre@attribute:href(erlang:element(2, Config))},
            {attr, lustre@attribute:rel(<<"noopener noreferrer"/utf8>>)},
            {attr, lustre@attribute:target(<<"_blank"/utf8>>)},
            width(content),
            height(content),
            {class,
                0,
                <<<<<<<<(<<"ccx"/utf8>>)/binary, " "/utf8>>/binary,
                            (<<"ccy"/utf8>>)/binary>>/binary,
                        " "/utf8>>/binary,
                    (<<"lnk"/utf8>>)/binary>>} |
            Attrs],
        {unkeyed, [erlang:element(3, Config)]}
    ).

-file("src/lustre/stylish.gleam", 689).
?DOC(
    " A link for downloading a file.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " download([], LinkConfig(url: \"/files/document.pdf\", label: text(\"Download PDF\")))\n"
    " ```\n"
).
-spec download(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ETI)),
    link_config(ETI)
) -> lustre@stylish@internal@model:element(ETI).
download(Attrs, Config) ->
    lustre@stylish@internal@model:element(
        as_el,
        {node_name, <<"a"/utf8>>},
        [{attr, lustre@attribute:href(erlang:element(2, Config))},
            {attr, lustre@attribute:download(<<""/utf8>>)},
            width(content),
            height(content),
            {class,
                0,
                <<<<<<<<(<<"ccx"/utf8>>)/binary, " "/utf8>>/binary,
                            (<<"ccy"/utf8>>)/binary>>/binary,
                        " "/utf8>>/binary,
                    (<<"lnk"/utf8>>)/binary>>} |
            Attrs],
        {unkeyed, [erlang:element(3, Config)]}
    ).

-file("src/lustre/stylish.gleam", 730).
?DOC(
    " Display an image.\n"
    "\n"
    " The `description` field is used for the `alt` attribute, providing accessibility.\n"
    " Describe what someone would need to know if they couldn't see the image.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " image([width(px(200))], ImageConfig(\n"
    "   src: \"/images/logo.png\",\n"
    "   description: \"Company logo\"\n"
    " ))\n"
    " ```\n"
).
-spec image(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), ETN)),
    image_config()
) -> lustre@stylish@internal@model:element(ETN).
image(Attrs, Config) ->
    Image_attrs = begin
        _pipe = Attrs,
        gleam@list:filter(_pipe, fun(Attr) -> case Attr of
                    {width, _} ->
                        true;

                    {height, _} ->
                        true;

                    _ ->
                        false
                end end)
    end,
    lustre@stylish@internal@model:element(
        as_el,
        generic,
        [{class, 0, <<"ic"/utf8>>} | Attrs],
        {unkeyed,
            [lustre@stylish@internal@model:element(
                    as_el,
                    {node_name, <<"img"/utf8>>},
                    [{attr, lustre@attribute:src(erlang:element(2, Config))},
                        {attr, lustre@attribute:alt(erlang:element(3, Config))} |
                        Image_attrs],
                    {unkeyed, []}
                )]}
    ).

-file("src/lustre/stylish.gleam", 772).
?DOC(
    " Make an element transparent and ignore mouse/touch events.\n"
    "\n"
    " The element will still take up space in the layout.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([transparent(True)], text(\"You can't see or click me!\"))\n"
    " ```\n"
).
-spec transparent(boolean()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
transparent(Is_transparent) ->
    case Is_transparent of
        true ->
            {style_class, 1, {transparency, <<"transparent"/utf8>>, 1.0}};

        false ->
            {style_class, 1, {transparency, <<"visible"/utf8>>, +0.0}}
    end.

-file("src/lustre/stylish.gleam", 794).
?DOC(
    " Set the opacity of an element.\n"
    "\n"
    " Takes a value between 0.0 (fully transparent) and 1.0 (fully opaque).\n"
    " This is semantically equivalent to CSS opacity.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([alpha(0.5)], text(\"Half transparent\"))\n"
    " ```\n"
).
-spec alpha(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
alpha(Opacity) ->
    Transparency = begin
        _pipe = Opacity,
        _pipe@1 = gleam@float:max(_pipe, +0.0),
        _pipe@2 = gleam@float:min(_pipe@1, 1.0),
        (fun(X) -> 1.0 - X end)(_pipe@2)
    end,
    Class_name = <<"transparency-"/utf8,
        (lustre@stylish@internal@model:float_class(Transparency))/binary>>,
    {style_class, 1, {transparency, Class_name, Transparency}}.

-file("src/lustre/stylish.gleam", 817).
?DOC(
    " Scale an element.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([scale(1.5)], text(\"150% size\"))\n"
    " ```\n"
).
-spec scale(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
scale(Factor) ->
    {transform_component, 8388608, {scale, {Factor, Factor, 1.0}}}.

-file("src/lustre/stylish.gleam", 830).
?DOC(
    " Rotate an element.\n"
    "\n"
    " The angle is in radians. Use functions like `degrees` to convert from degrees.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([rotate(3.14159)], text(\"Upside down\"))\n"
    " ```\n"
).
-spec rotate(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
rotate(Angle) ->
    {transform_component, 16777216, {rotate, {+0.0, +0.0, 1.0}, Angle}}.

-file("src/lustre/stylish.gleam", 844).
?DOC(
    " Move an element up.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([move_up(10.0)], text(\"Shifted up 10px\"))\n"
    " ```\n"
).
-spec move_up(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
move_up(Distance) ->
    {transform_component, 67108864, {move_y, +0.0 - Distance}}.

-file("src/lustre/stylish.gleam", 855).
?DOC(
    " Move an element down.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([move_down(10.0)], text(\"Shifted down 10px\"))\n"
    " ```\n"
).
-spec move_down(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
move_down(Distance) ->
    {transform_component, 67108864, {move_y, Distance}}.

-file("src/lustre/stylish.gleam", 866).
?DOC(
    " Move an element right.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([move_right(10.0)], text(\"Shifted right 10px\"))\n"
    " ```\n"
).
-spec move_right(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
move_right(Distance) ->
    {transform_component, 33554432, {move_x, Distance}}.

-file("src/lustre/stylish.gleam", 877).
?DOC(
    " Move an element left.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el([move_left(10.0)], text(\"Shifted left 10px\"))\n"
    " ```\n"
).
-spec move_left(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
move_left(Distance) ->
    {transform_component, 33554432, {move_x, +0.0 - Distance}}.

-file("src/lustre/stylish.gleam", 956).
?DOC(
    " Place an element above the current element.\n"
    "\n"
    " This element will not affect the layout - it's positioned absolutely.\n"
    "\n"
    " ```gleam\n"
    " el([above(text(\"Tooltip!\"))], text(\"Hover me\"))\n"
    " ```\n"
).
-spec above(lustre@stylish@internal@model:element(EUH)) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EUH).
above(Element) ->
    {nearby, above, Element}.

-file("src/lustre/stylish.gleam", 965).
?DOC(
    " Place an element below the current element.\n"
    "\n"
    " ```gleam\n"
    " el([below(dropdown_menu)], button_content)\n"
    " ```\n"
).
-spec below(lustre@stylish@internal@model:element(EUK)) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EUK).
below(Element) ->
    {nearby, below, Element}.

-file("src/lustre/stylish.gleam", 974).
?DOC(
    " Place an element to the right of the current element.\n"
    "\n"
    " ```gleam\n"
    " el([on_right(label)], input_field)\n"
    " ```\n"
).
-spec on_right(lustre@stylish@internal@model:element(EUN)) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EUN).
on_right(Element) ->
    {nearby, on_right, Element}.

-file("src/lustre/stylish.gleam", 983).
?DOC(
    " Place an element to the left of the current element.\n"
    "\n"
    " ```gleam\n"
    " el([on_left(icon)], text_content)\n"
    " ```\n"
).
-spec on_left(lustre@stylish@internal@model:element(EUQ)) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EUQ).
on_left(Element) ->
    {nearby, on_left, Element}.

-file("src/lustre/stylish.gleam", 992).
?DOC(
    " Place an element in front of the current element (higher z-index).\n"
    "\n"
    " ```gleam\n"
    " el([in_front(overlay)], main_content)\n"
    " ```\n"
).
-spec in_front(lustre@stylish@internal@model:element(EUT)) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EUT).
in_front(Element) ->
    {nearby, in_front, Element}.

-file("src/lustre/stylish.gleam", 1001).
?DOC(
    " Place an element behind the current element's content (lower z-index).\n"
    "\n"
    " ```gleam\n"
    " el([behind_content(background_decoration)], foreground_content)\n"
    " ```\n"
).
-spec behind_content(lustre@stylish@internal@model:element(EUW)) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EUW).
behind_content(Element) ->
    {nearby, behind, Element}.

-file("src/lustre/stylish.gleam", 1101).
-spec convert_layout_options(list(layout_option())) -> list(lustre@stylish@internal@model:layout_option()).
convert_layout_options(Opts) ->
    gleam@list:map(Opts, fun(Opt) -> case Opt of
                no_hover ->
                    {hover_option, no_hover};

                force_hover ->
                    {hover_option, force_hover};

                {focus_style, Style} ->
                    {focus_style_option, Style};

                no_static_style_sheet ->
                    {render_mode_option, no_static_style_sheet}
            end end).

-file("src/lustre/stylish.gleam", 1077).
?DOC(
    " Same as `layout` but you can provide rendering options.\n"
    "\n"
    " ```gleam\n"
    " import lustre/stylish as el\n"
    " \n"
    " el.layout_with(\n"
    "   el.LayoutOptions(options: [el.NoHover]),\n"
    "   [],\n"
    "   view()\n"
    " )\n"
    " ```\n"
).
-spec layout_with(
    layout_options(),
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EVE)),
    lustre@stylish@internal@model:element(EVE)
) -> lustre@vdom@vnode:element(EVE).
layout_with(Config, Attrs, Child) ->
    Internal_options = convert_layout_options(erlang:element(2, Config)),
    Classes_string = <<<<<<<<(<<"ui"/utf8>>)/binary, " "/utf8>>/binary,
                (<<"s"/utf8>>)/binary>>/binary,
            " "/utf8>>/binary,
        (<<"e"/utf8>>)/binary>>,
    lustre@stylish@internal@model:render_root(
        Internal_options,
        lists:append(
            [[lustre@stylish@internal@model:html_class_attr(Classes_string)],
                lustre@stylish@internal@model:root_style(),
                Attrs]
        ),
        Child
    ).

-file("src/lustre/stylish.gleam", 1044).
?DOC(
    " Convert an Element into HTML that can be displayed.\n"
    "\n"
    " This is your top-level node where you turn `Element` into `Html`.\n"
    "\n"
    " ```gleam\n"
    " import lustre\n"
    " import lustre/stylish as el\n"
    " \n"
    " pub fn main() {\n"
    "   let app = lustre.element(el.layout([], view()))\n"
    "   let assert Ok(_) = lustre.start(app, \"#app\", Nil)\n"
    " }\n"
    " ```\n"
).
-spec layout(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EUZ)),
    lustre@stylish@internal@model:element(EUZ)
) -> lustre@vdom@vnode:element(EUZ).
layout(Attrs, Child) ->
    layout_with({layout_options, []}, Attrs, Child).

-file("src/lustre/stylish.gleam", 1123).
?DOC(
    " Embed raw Lustre HTML elements.\n"
    "\n"
    " Use this to embed standard HTML elements that don't need elm-ui styling.\n"
    "\n"
    " ```gleam\n"
    " import lustre/element/html\n"
    " \n"
    " el([], html(html.video([attribute.src(\"video.mp4\")], [])))\n"
    " ```\n"
).
-spec html(lustre@vdom@vnode:element(EVL)) -> lustre@stylish@internal@model:element(EVL).
html(Lustre_element) ->
    {unstyled, fun(_) -> Lustre_element end}.

-file("src/lustre/stylish.gleam", 1134).
?DOC(
    " Convert a Lustre attribute to an Element attribute.\n"
    "\n"
    " ```gleam\n"
    " import lustre/attribute as attr\n"
    " \n"
    " el([html_attribute(attr.id(\"my-id\"))], content)\n"
    " ```\n"
).
-spec html_attribute(lustre@vdom@vattr:attribute(EVO)) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EVO).
html_attribute(Attr) ->
    {attr, Attr}.

-file("src/lustre/stylish.gleam", 1145).
?DOC(
    " Transform the messages produced by an Element.\n"
    "\n"
    " ```gleam\n"
    " map(ButtonClicked, button_element)\n"
    " ```\n"
).
-spec map(fun((EVR) -> EVS), lustre@stylish@internal@model:element(EVR)) -> lustre@stylish@internal@model:element(EVS).
map(F, Element) ->
    lustre@stylish@internal@model:map(F, Element).

-file("src/lustre/stylish.gleam", 1154).
?DOC(
    " Transform the messages produced by an Attribute.\n"
    "\n"
    " ```gleam\n"
    " map_attribute(ButtonClicked, on_click_attr)\n"
    " ```\n"
).
-spec map_attribute(
    fun((EVV) -> EVW),
    lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EVV)
) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EVW).
map_attribute(F, Attr) ->
    lustre@stylish@internal@model:map_attr(F, Attr).

-file("src/lustre/stylish.gleam", 1174).
?DOC(
    " Style an element when the mouse is over it.\n"
    "\n"
    " Note: This is a simplified implementation. For full pseudo-class support,\n"
    " you may need to use CSS directly via html_attribute.\n"
    "\n"
    " ```gleam\n"
    " import lustre/attribute\n"
    " \n"
    " el([html_attribute(attribute.class(\"hoverable\"))], text(\"Hover me\"))\n"
    " ```\n"
).
-spec mouse_over(list(decoration(EVZ))) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EVZ).
mouse_over(Styles) ->
    case Styles of
        [{decoration, Attr} | _] ->
            Attr;

        [] ->
            no_attribute
    end.

-file("src/lustre/stylish.gleam", 1191).
?DOC(
    " Style an element when it's being clicked.\n"
    "\n"
    " Note: This is a simplified implementation. For full pseudo-class support,\n"
    " you may need to use CSS directly via html_attribute.\n"
    "\n"
    " ```gleam\n"
    " el([mouse_down([Decoration(scale(0.95))])], text(\"Click me\"))\n"
    " ```\n"
).
-spec mouse_down(list(decoration(EWD))) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EWD).
mouse_down(Styles) ->
    case Styles of
        [{decoration, Attr} | _] ->
            Attr;

        [] ->
            no_attribute
    end.

-file("src/lustre/stylish.gleam", 1206).
?DOC(
    " Style an element when it has focus.\n"
    "\n"
    " Note: This is a simplified implementation. For full pseudo-class support,\n"
    " you may need to use CSS directly via html_attribute.\n"
    "\n"
    " ```gleam\n"
    " el([focused([Decoration(alpha(1.0))])], input_element)\n"
    " ```\n"
).
-spec focused(list(decoration(EWH))) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), EWH).
focused(Styles) ->
    case Styles of
        [{decoration, Attr} | _] ->
            Attr;

        [] ->
            no_attribute
    end.

-file("src/lustre/stylish.gleam", 1246).
?DOC(
    " Classify a device based on window dimensions.\n"
    "\n"
    " Useful for responsive layouts:\n"
    " - Phone: width <= 600px\n"
    " - Tablet: width <= 1200px\n"
    " - Desktop: width <= 1800px\n"
    " - BigDesktop: width > 1800px\n"
    "\n"
    " ```gleam\n"
    " case classify_device(Device(width: 800, height: 600)) {\n"
    "   Device(Tablet, Landscape) -> tablet_layout()\n"
    "   Device(Phone, _) -> mobile_layout()\n"
    "   _ -> desktop_layout()\n"
    " }\n"
    " ```\n"
).
-spec classify_device({integer(), integer()}) -> device().
classify_device(Window) ->
    {Width, Height} = Window,
    Class = case Width of
        W when W =< 600 ->
            phone;

        W@1 when W@1 =< 1200 ->
            tablet;

        W@2 when W@2 =< 1800 ->
            desktop;

        _ ->
            big_desktop
    end,
    Orientation = case Width >= Height of
        true ->
            landscape;

        false ->
            portrait
    end,
    {device, Class, Orientation}.

-file("src/lustre/stylish.gleam", 1292).
-spec modular_down(float(), float(), integer()) -> float().
modular_down(Base, Ratio, Step) ->
    case Step >= 0 of
        true ->
            Base;

        false ->
            modular_down(case Ratio of
                    +0.0 -> +0.0;
                    -0.0 -> -0.0;
                    Gleam@denominator -> Base / Gleam@denominator
                end, Ratio, Step + 1)
    end.

-file("src/lustre/stylish.gleam", 1285).
-spec modular_up(float(), float(), integer()) -> float().
modular_up(Base, Ratio, Step) ->
    case Step =< 0 of
        true ->
            Base;

        false ->
            modular_up(Base * Ratio, Ratio, Step - 1)
    end.

-file("src/lustre/stylish.gleam", 1277).
?DOC(
    " Create a modular scale.\n"
    "\n"
    " A modular scale is a sequence of numbers where each value is the previous\n"
    " value multiplied by a ratio. Useful for creating harmonious font sizes.\n"
    "\n"
    " ```gleam\n"
    " // Golden ratio scale\n"
    " let scale = modular(16.0, 1.618, _)\n"
    " \n"
    " font.size(float.round(scale(0)))  // 16\n"
    " font.size(float.round(scale(1)))  // 26\n"
    " font.size(float.round(scale(2)))  // 42\n"
    " font.size(float.round(scale(-1))) // 10\n"
    " ```\n"
).
-spec modular(float(), float(), integer()) -> float().
modular(Base, Ratio, Step) ->
    case Step of
        0 ->
            Base;

        S when S > 0 ->
            modular_up(Base, Ratio, S);

        _ ->
            modular_down(Base, Ratio, Step)
    end.

-file("src/lustre/stylish.gleam", 1313).
?DOC(
    " Highlight the boundaries of this element for debugging.\n"
    "\n"
    " Adds a border and background to show the element's size and position.\n"
    "\n"
    " ```gleam\n"
    " el([explain(Layout)], mysterious_element)\n"
    " ```\n"
).
-spec explain(explain_reason()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
explain(Reason) ->
    case Reason of
        layout ->
            {style_class,
                2048,
                {single,
                    <<"explain"/utf8>>,
                    <<"border"/utf8>>,
                    <<"2px dashed red !important"/utf8>>}}
    end.
