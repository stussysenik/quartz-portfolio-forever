-module(lustre@stylish@background).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/background.gleam").
-export([color/1, gradient/1, image/1, uncropped/1, tiled/1, tiled_x/1, tiled_y/1]).
-export_type([gradient_config/0]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " Background styling functions for lustre_stylish.\n"
    "\n"
    " This module provides functions for setting background colors, gradients,\n"
    " and images on elements.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " import lustre_stylish as el\n"
    " import lustre/stylish/background\n"
    "\n"
    " el.el([\n"
    "   background.color(el.rgb(0.9, 0.9, 0.95)),\n"
    "   el.padding(20),\n"
    " ], el.text(\"Light background\"))\n"
    " ```\n"
).

-type gradient_config() :: {gradient_config,
        float(),
        list(lustre@stylish@internal@model:color())}.

-file("src/lustre/stylish/background.gleam", 43).
?DOC(
    " Set the background color.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([background.color(el.rgb(1.0, 1.0, 0.9))], el.text(\"Yellow background\"))\n"
    " ```\n"
).
-spec color(lustre@stylish@internal@model:color()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
color(Bg_color) ->
    {style_class,
        256,
        {colored,
            <<"bg-"/utf8,
                (lustre@stylish@internal@model:format_color_class(Bg_color))/binary>>,
            <<"background-color"/utf8>>,
            Bg_color}}.

-file("src/lustre/stylish/background.gleam", 74).
?DOC(
    " Create a linear gradient background.\n"
    "\n"
    " The angle is in radians where 0 is up and pi (~3.14159) is down.\n"
    " Colors will be evenly spaced across the gradient.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([\n"
    "   background.gradient(GradientConfig(\n"
    "     angle: 0.0,  // Vertical gradient going up\n"
    "     steps: [\n"
    "       el.rgb(0.0, 0.5, 1.0),  // Blue at bottom\n"
    "       el.rgb(1.0, 1.0, 1.0),  // White at top\n"
    "     ]\n"
    "   ))\n"
    " ], el.text(\"Gradient background\"))\n"
    " ```\n"
).
-spec gradient(gradient_config()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
gradient(Config) ->
    case erlang:element(3, Config) of
        [] ->
            no_attribute;

        [Single_color] ->
            color(Single_color);

        _ ->
            Color_classes = begin
                _pipe = erlang:element(3, Config),
                _pipe@1 = gleam@list:map(
                    _pipe,
                    fun lustre@stylish@internal@model:format_color_class/1
                ),
                gleam@string:join(_pipe@1, <<"-"/utf8>>)
            end,
            Color_values = begin
                _pipe@2 = erlang:element(3, Config),
                _pipe@3 = gleam@list:map(
                    _pipe@2,
                    fun lustre@stylish@internal@model:format_color/1
                ),
                gleam@string:join(_pipe@3, <<", "/utf8>>)
            end,
            Class_name = <<<<<<"bg-grad-"/utf8,
                        (lustre@stylish@internal@model:float_class(
                            erlang:element(2, Config)
                        ))/binary>>/binary,
                    "-"/utf8>>/binary,
                Color_classes/binary>>,
            Css_value = <<<<<<<<"linear-gradient("/utf8,
                            (gleam_stdlib:float_to_string(
                                erlang:element(2, Config)
                            ))/binary>>/binary,
                        "rad, "/utf8>>/binary,
                    Color_values/binary>>/binary,
                ")"/utf8>>,
            {style_class,
                1024,
                {single, Class_name, <<"background-image"/utf8>>, Css_value}}
    end.

-file("src/lustre/stylish/background.gleam", 126).
?DOC(
    " A background image that covers the element, maintaining aspect ratio.\n"
    "\n"
    " The image is centered and scaled to cover the entire element,\n"
    " cropping any overflow.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([\n"
    "   background.image(\"/images/hero.jpg\"),\n"
    "   el.width(el.fill()),\n"
    "   el.height(el.px(400)),\n"
    " ], el.none())\n"
    " ```\n"
).
-spec image(binary()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
image(Src) ->
    {attr,
        lustre@attribute:style(
            <<"background"/utf8>>,
            <<<<"url(\""/utf8, Src/binary>>/binary,
                "\") center / cover no-repeat"/utf8>>
        )}.

-file("src/lustre/stylish/background.gleam", 143).
?DOC(
    " A background image that fits within the element, maintaining aspect ratio.\n"
    "\n"
    " The image is centered and scaled to fit completely within the element\n"
    " without cropping.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([background.uncropped(\"/images/logo.png\")], el.none())\n"
    " ```\n"
).
-spec uncropped(binary()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
uncropped(Src) ->
    {attr,
        lustre@attribute:style(
            <<"background"/utf8>>,
            <<<<"url(\""/utf8, Src/binary>>/binary,
                "\") center / contain no-repeat"/utf8>>
        )}.

-file("src/lustre/stylish/background.gleam", 157).
?DOC(
    " A tiled background image (repeats in both x and y directions).\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([background.tiled(\"/images/pattern.png\")], el.text(\"Tiled pattern\"))\n"
    " ```\n"
).
-spec tiled(binary()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
tiled(Src) ->
    {attr,
        lustre@attribute:style(
            <<"background"/utf8>>,
            <<<<"url(\""/utf8, Src/binary>>/binary, "\") repeat"/utf8>>
        )}.

-file("src/lustre/stylish/background.gleam", 168).
?DOC(
    " A background image that tiles horizontally.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([background.tiled_x(\"/images/stripe.png\")], el.text(\"Horizontal tiles\"))\n"
    " ```\n"
).
-spec tiled_x(binary()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
tiled_x(Src) ->
    {attr,
        lustre@attribute:style(
            <<"background"/utf8>>,
            <<<<"url(\""/utf8, Src/binary>>/binary, "\") repeat-x"/utf8>>
        )}.

-file("src/lustre/stylish/background.gleam", 179).
?DOC(
    " A background image that tiles vertically.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([background.tiled_y(\"/images/stripe.png\")], el.text(\"Vertical tiles\"))\n"
    " ```\n"
).
-spec tiled_y(binary()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
tiled_y(Src) ->
    {attr,
        lustre@attribute:style(
            <<"background"/utf8>>,
            <<<<"url(\""/utf8, Src/binary>>/binary, "\") repeat-y"/utf8>>
        )}.
