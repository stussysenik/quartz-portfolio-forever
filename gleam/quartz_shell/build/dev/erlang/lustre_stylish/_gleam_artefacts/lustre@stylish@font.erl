-module(lustre@stylish@font).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/font.gleam").
-export([color/1, size/1, family/1, typeface/1, letter_spacing/1, word_spacing/1]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " Font styling functions for lustre_stylish.\n"
    "\n"
    " This module provides functions for styling text, including:\n"
    " - Font families (typeface, serif, sans-serif, monospace)\n"
    " - Font size and color\n"
    " - Text alignment (left, right, center, justify)\n"
    " - Font weight (bold, light, etc.)\n"
    " - Font styles (italic, underline, strike-through)\n"
    " - Letter and word spacing\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " import lustre_stylish as el\n"
    " import lustre/stylish/font\n"
    "\n"
    " el.el([\n"
    "   font.color(el.rgb(0.0, 0.0, 1.0)),\n"
    "   font.size(18),\n"
    "   font.family([font.typeface(\"Open Sans\"), font.sans_serif]),\n"
    " ], el.text(\"Stylish text!\"))\n"
    " ```\n"
    "\n"
    " **Note:** `font.color`, `font.size`, and `font.family` are inherited,\n"
    " meaning you can set them at the top of your view and all subsequent\n"
    " nodes will have that value.\n"
).

-file("src/lustre/stylish/font.gleam", 51).
?DOC(
    " Set the text color.\n"
    "\n"
    " This is inherited by child elements.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([font.color(el.rgb(1.0, 0.0, 0.0))], el.text(\"Red text\"))\n"
    " ```\n"
).
-spec color(lustre@stylish@internal@model:color()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
color(Font_color) ->
    {style_class,
        16384,
        {colored,
            <<"fc-"/utf8,
                (lustre@stylish@internal@model:format_color_class(Font_color))/binary>>,
            <<"color"/utf8>>,
            Font_color}}.

-file("src/lustre/stylish/font.gleam", 71).
?DOC(
    " Set the font size in pixels.\n"
    "\n"
    " This is inherited by child elements.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([font.size(24)], el.text(\"Large text\"))\n"
    " ```\n"
).
-spec size(integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
size(Size) ->
    {style_class, 16, {font_size, Size}}.

-file("src/lustre/stylish/font.gleam", 93).
?DOC(
    " Set the font family stack.\n"
    "\n"
    " This is inherited by child elements. Fonts are tried in order until\n"
    " one is available on the user's system.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([\n"
    "   font.family([\n"
    "     font.typeface(\"Helvetica Neue\"),\n"
    "     font.typeface(\"Helvetica\"),\n"
    "     font.sans_serif,\n"
    "   ])\n"
    " ], el.text(\"Clean text\"))\n"
    " ```\n"
).
-spec family(list(lustre@stylish@internal@model:font())) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
family(Families) ->
    Class_name = <<"ff-"/utf8,
        (lustre@stylish@internal@model:render_font_class_name(Families))/binary>>,
    {style_class, 32, {font_family, Class_name, Families}}.

-file("src/lustre/stylish/font.gleam", 105).
?DOC(
    " A specific typeface by name.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " font.typeface(\"Open Sans\")\n"
    " ```\n"
).
-spec typeface(binary()) -> lustre@stylish@internal@model:font().
typeface(Name) ->
    {typeface, Name}.

-file("src/lustre/stylish/font.gleam", 156).
?DOC(
    " Set spacing between letters.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([font.letter_spacing(2.0)], el.text(\"S p a c e d\"))\n"
    " ```\n"
).
-spec letter_spacing(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
letter_spacing(Offset) ->
    {style_class,
        65536,
        {single,
            <<"ls-"/utf8,
                (lustre@stylish@internal@model:float_class(Offset))/binary>>,
            <<"letter-spacing"/utf8>>,
            <<(lustre@stylish@internal@model:float_class(Offset))/binary,
                "px"/utf8>>}}.

-file("src/lustre/stylish/font.gleam", 174).
?DOC(
    " Set spacing between words.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([font.word_spacing(10.0)], el.text(\"Wide words\"))\n"
    " ```\n"
).
-spec word_spacing(float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
word_spacing(Offset) ->
    {style_class,
        32768,
        {single,
            <<"ws-"/utf8,
                (lustre@stylish@internal@model:float_class(Offset))/binary>>,
            <<"word-spacing"/utf8>>,
            <<(lustre@stylish@internal@model:float_class(Offset))/binary,
                "px"/utf8>>}}.
