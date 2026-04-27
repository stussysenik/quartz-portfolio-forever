-module(lustre@stylish@region).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/region.gleam").
-export([heading/1, description/1]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " Accessibility landmarks for screen readers and assistive technologies.\n"
    "\n"
    " This module provides attributes that mark regions of your page with\n"
    " semantic meaning, helping users of assistive technology navigate your app.\n"
    "\n"
    " ## Landmarks\n"
    "\n"
    " - `main_content` - The main content area\n"
    " - `navigation` - A navigation region\n"
    " - `aside` - Complementary content\n"
    " - `footer` - Footer information\n"
    "\n"
    " ## Headings\n"
    "\n"
    " - `heading` - Mark an element as a heading (h1-h6)\n"
    "\n"
    " ## Live Regions\n"
    "\n"
    " - `announce` - Content changes will be announced\n"
    " - `announce_urgently` - Content changes will interrupt other announcements\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " import lustre_stylish as el\n"
    " import lustre/stylish/region\n"
    " \n"
    " el.column([region.main_content], [\n"
    "   el.el([region.heading(1)], el.text(\"Welcome\")),\n"
    "   el.paragraph([], [el.text(\"Main content here...\")]),\n"
    " ])\n"
).

-file("src/lustre/stylish/region.gleam", 78).
?DOC(
    " Mark this element as a heading at the specified level (1-6).\n"
    "\n"
    " This will wrap the content in an appropriate heading tag when possible.\n"
    "\n"
    " ```gleam\n"
    " el.el([region.heading(1)], el.text(\"Page Title\"))\n"
    " el.el([region.heading(2)], el.text(\"Section\"))\n"
    " ```\n"
).
-spec heading(integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
heading(Level) ->
    {describe, {heading, Level}}.

-file("src/lustre/stylish/region.gleam", 111).
?DOC(
    " Add an aria-label description to this element.\n"
    "\n"
    " ```gleam\n"
    " import lustre/attribute\n"
    " \n"
    " el.el([region.description(\"Close dialog\")], close_button)\n"
    " ```\n"
).
-spec description(binary()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
description(Label) ->
    {attr, lustre@attribute:attribute(<<"aria-label"/utf8>>, Label)}.
