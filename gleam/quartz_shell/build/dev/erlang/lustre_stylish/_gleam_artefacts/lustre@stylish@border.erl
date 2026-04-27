-module(lustre@stylish@border).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/border.gleam").
-export([color/1, width/1, width_xy/2, width_each/1, rounded/1, round_each/1, shadow/1, glow/2, inner_shadow/1, inner_glow/2]).
-export_type([shadow_config/0, round_each_config/0, width_each_config/0]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " Border styling functions for lustre_stylish.\n"
    "\n"
    " This module provides functions for styling borders, including:\n"
    " - Border color and width\n"
    " - Border styles (solid, dashed, dotted)\n"
    " - Rounded corners\n"
    " - Box shadows and glows\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " import lustre_stylish as el\n"
    " import lustre/stylish/border\n"
    "\n"
    " el.el([\n"
    "   border.color(el.rgb(0.5, 0.5, 0.5)),\n"
    "   border.width(2),\n"
    "   border.rounded(8),\n"
    "   border.solid(),\n"
    " ], el.text(\"Bordered box\"))\n"
    " ```\n"
).

-type shadow_config() :: {shadow_config,
        {float(), float()},
        float(),
        float(),
        lustre@stylish@internal@model:color()}.

-type round_each_config() :: {round_each_config,
        integer(),
        integer(),
        integer(),
        integer()}.

-type width_each_config() :: {width_each_config,
        integer(),
        integer(),
        integer(),
        integer()}.

-file("src/lustre/stylish/border.gleam", 67).
?DOC(
    " Set the border color.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([border.color(el.rgb(0.0, 0.0, 0.0))], el.text(\"Black border\"))\n"
    " ```\n"
).
-spec color(lustre@stylish@internal@model:color()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
color(Border_color) ->
    {style_class,
        268435456,
        {colored,
            <<"bc-"/utf8,
                (lustre@stylish@internal@model:format_color_class(Border_color))/binary>>,
            <<"border-color"/utf8>>,
            Border_color}}.

-file("src/lustre/stylish/border.gleam", 87).
?DOC(
    " Set border width on all sides.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([border.width(2)], el.text(\"2px border all around\"))\n"
    " ```\n"
).
-spec width(integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
width(Size) ->
    {style_class,
        2048,
        {border_width,
            <<"b-"/utf8, (erlang:integer_to_binary(Size))/binary>>,
            Size,
            Size,
            Size,
            Size}}.

-file("src/lustre/stylish/border.gleam", 101).
?DOC(
    " Set horizontal and vertical border widths.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([border.width_xy(2, 4)], el.text(\"2px horizontal, 4px vertical\"))\n"
    " ```\n"
).
-spec width_xy(integer(), integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
width_xy(X, Y) ->
    {style_class,
        2048,
        {border_width,
            <<<<<<"b-"/utf8, (erlang:integer_to_binary(X))/binary>>/binary,
                    "-"/utf8>>/binary,
                (erlang:integer_to_binary(Y))/binary>>,
            Y,
            X,
            Y,
            X}}.

-file("src/lustre/stylish/border.gleam", 128).
?DOC(
    " Set border width on each side independently.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([\n"
    "   border.width_each(WidthEachConfig(\n"
    "     top: 1,\n"
    "     right: 2,\n"
    "     bottom: 3,\n"
    "     left: 4,\n"
    "   ))\n"
    " ], el.text(\"Custom borders\"))\n"
    " ```\n"
).
-spec width_each(width_each_config()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
width_each(Config) ->
    case {(erlang:element(2, Config) =:= erlang:element(4, Config)) andalso (erlang:element(
            5,
            Config
        )
        =:= erlang:element(3, Config)),
        erlang:element(2, Config) =:= erlang:element(3, Config)} of
        {true, true} ->
            width(erlang:element(2, Config));

        {true, false} ->
            width_xy(erlang:element(5, Config), erlang:element(2, Config));

        {false, _} ->
            {style_class,
                2048,
                {border_width,
                    <<<<<<<<<<<<<<"b-"/utf8,
                                                (erlang:integer_to_binary(
                                                    erlang:element(2, Config)
                                                ))/binary>>/binary,
                                            "-"/utf8>>/binary,
                                        (erlang:integer_to_binary(
                                            erlang:element(3, Config)
                                        ))/binary>>/binary,
                                    "-"/utf8>>/binary,
                                (erlang:integer_to_binary(
                                    erlang:element(4, Config)
                                ))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(erlang:element(5, Config)))/binary>>,
                    erlang:element(2, Config),
                    erlang:element(3, Config),
                    erlang:element(4, Config),
                    erlang:element(5, Config)}}
    end.

-file("src/lustre/stylish/border.gleam", 204).
?DOC(
    " Round all corners equally.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([border.rounded(8)], el.text(\"Rounded corners\"))\n"
    " ```\n"
).
-spec rounded(integer()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
rounded(Radius) ->
    {style_class,
        131072,
        {single,
            <<"br-"/utf8, (erlang:integer_to_binary(Radius))/binary>>,
            <<"border-radius"/utf8>>,
            <<(erlang:integer_to_binary(Radius))/binary, "px"/utf8>>}}.

-file("src/lustre/stylish/border.gleam", 229).
?DOC(
    " Round each corner independently.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([\n"
    "   border.round_each(RoundEachConfig(\n"
    "     top_left: 0,\n"
    "     top_right: 8,\n"
    "     bottom_left: 8,\n"
    "     bottom_right: 0,\n"
    "   ))\n"
    " ], el.text(\"Custom rounded corners\"))\n"
    " ```\n"
).
-spec round_each(round_each_config()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
round_each(Config) ->
    {style_class,
        131072,
        {single,
            <<<<<<<<<<<<<<"br-"/utf8,
                                        (erlang:integer_to_binary(
                                            erlang:element(2, Config)
                                        ))/binary>>/binary,
                                    "-"/utf8>>/binary,
                                (erlang:integer_to_binary(
                                    erlang:element(3, Config)
                                ))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(erlang:element(4, Config)))/binary>>/binary,
                    "-"/utf8>>/binary,
                (erlang:integer_to_binary(erlang:element(5, Config)))/binary>>,
            <<"border-radius"/utf8>>,
            <<<<<<<<<<<<<<(erlang:integer_to_binary(erlang:element(2, Config)))/binary,
                                        "px "/utf8>>/binary,
                                    (erlang:integer_to_binary(
                                        erlang:element(3, Config)
                                    ))/binary>>/binary,
                                "px "/utf8>>/binary,
                            (erlang:integer_to_binary(erlang:element(5, Config)))/binary>>/binary,
                        "px "/utf8>>/binary,
                    (erlang:integer_to_binary(erlang:element(4, Config)))/binary>>/binary,
                "px"/utf8>>}}.

-file("src/lustre/stylish/border.gleam", 304).
?DOC(
    " Add a drop shadow to the element.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([\n"
    "   border.shadow(ShadowConfig(\n"
    "     offset: #(2.0, 2.0),\n"
    "     size: 0.0,\n"
    "     blur: 4.0,\n"
    "     color: el.rgba(0.0, 0.0, 0.0, 0.3),\n"
    "   ))\n"
    " ], el.text(\"Drop shadow\"))\n"
    " ```\n"
).
-spec shadow(shadow_config()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
shadow(Config) ->
    {Offset_x, Offset_y} = erlang:element(2, Config),
    Shade = {shadow,
        erlang:element(5, Config),
        {erlang:round(Offset_x), erlang:round(Offset_y)},
        erlang:round(erlang:element(4, Config)),
        erlang:round(erlang:element(3, Config))},
    {style_class,
        524288,
        {single,
            lustre@stylish@internal@model:box_shadow_class(Shade),
            <<"box-shadow"/utf8>>,
            lustre@stylish@internal@model:format_box_shadow(Shade)}}.

-file("src/lustre/stylish/border.gleam", 265).
?DOC(
    " A glowing effect around the element.\n"
    "\n"
    " This is a convenience function that creates a shadow with no offset.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([border.glow(el.rgb(0.0, 0.5, 1.0), 4.0)], el.text(\"Glowing!\"))\n"
    " ```\n"
).
-spec glow(lustre@stylish@internal@model:color(), float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
glow(Glow_color, Size) ->
    shadow({shadow_config, {+0.0, +0.0}, Size, Size * 2.0, Glow_color}).

-file("src/lustre/stylish/border.gleam", 341).
?DOC(
    " Add an inner shadow to the element.\n"
    "\n"
    " Inner shadows are currently rendered as regular shadows.\n"
    " Full inset shadow support may be added in a future version.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([\n"
    "   border.inner_shadow(ShadowConfig(\n"
    "     offset: #(0.0, 2.0),\n"
    "     size: 0.0,\n"
    "     blur: 4.0,\n"
    "     color: el.rgba(0.0, 0.0, 0.0, 0.2),\n"
    "   ))\n"
    " ], el.text(\"Inset shadow\"))\n"
    " ```\n"
).
-spec inner_shadow(shadow_config()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
inner_shadow(Config) ->
    {Offset_x, Offset_y} = erlang:element(2, Config),
    Shade = {shadow,
        erlang:element(5, Config),
        {erlang:round(Offset_x), erlang:round(Offset_y)},
        erlang:round(erlang:element(4, Config)),
        erlang:round(erlang:element(3, Config))},
    {style_class,
        524288,
        {single,
            lustre@stylish@internal@model:box_shadow_class(Shade),
            <<"box-shadow"/utf8>>,
            lustre@stylish@internal@model:format_box_shadow(Shade)}}.

-file("src/lustre/stylish/border.gleam", 281).
?DOC(
    " An inner glowing effect.\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " el.el([border.inner_glow(el.rgb(1.0, 1.0, 1.0), 2.0)], el.text(\"Inner glow\"))\n"
    " ```\n"
).
-spec inner_glow(lustre@stylish@internal@model:color(), float()) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
inner_glow(Glow_color, Size) ->
    inner_shadow({shadow_config, {+0.0, +0.0}, Size, Size * 2.0, Glow_color}).
