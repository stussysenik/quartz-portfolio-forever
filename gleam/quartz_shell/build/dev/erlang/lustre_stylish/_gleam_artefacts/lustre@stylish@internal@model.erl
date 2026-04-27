-module(lustre@stylish@internal@model).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/internal/model.gleam").
-export([add_node_name/2, align_x_name/1, align_y_name/1, float_class/1, transform_class/1, transform_value/1, compose_transformation/2, skippable/2, render_width/1, render_height/1, format_color/1, format_color_class/1, spacing_name/2, padding_name_float/4, length_class_name/1, format_drop_shadow/1, format_text_shadow/1, get_style_name/1, render_variant/1, format_box_shadow/1, page_class/0, paragraph_class/0, grid_class/0, single_class/0, column_class/0, row_class/0, context_classes/1, finalize_node/5, create_element/3, element/4, gather_attr_recursive/8, as_row/0, as_column/0, as_el/0, as_grid/0, as_paragraph/0, as_text_column/0, html_class_string/0, focus_default_style/0, default_options/0, options_to_record/1, no_style_sheet/0, 'div'/0, unstyled/1, map/2, map_attr/2, render_font_class_name/1, root_style/0, render_root/3, add_when/3, is_content/1, filter/1, get/2, get_spacing/2, get_width/1, get_height/1, extract_spacing_and_padding/1, only_styles/1, reduce_styles_recursive/3, variant_name/1, box_shadow_class/1, text_shadow_class/1, padding_name/4, untransformed/0, html_class_attr/1, reduce_recursive/2, tag/1]).
-export_type([element/1, embed_style/0, layout_context/0, attribute/2, style/0, property/0, aligned/0, h_align/0, v_align/0, length/0, color/0, transformation/0, transform_component/0, adjustment/0, font/0, variant/0, description/0, location/0, pseudo_class/0, axis/0, node_name/0, children/1, nearby_children/1, gathered/1, render_mode/0, hover_setting/0, focus_style/0, shadow/0, layout_option/0, option_record/0, spacing/0, padding/0, adjustment_calculation/0]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(false).

-type element(CVT) :: {unstyled,
        fun((layout_context()) -> lustre@vdom@vnode:element(CVT))} |
    {styled,
        list(style()),
        fun((embed_style(), layout_context()) -> lustre@vdom@vnode:element(CVT))} |
    {text, binary()} |
    empty.

-type embed_style() :: no_style_sheet |
    {static_root_and_dynamic, option_record(), list(style())} |
    {only_dynamic, option_record(), list(style())}.

-type layout_context() :: as_row |
    as_column |
    as_el |
    as_grid |
    as_paragraph |
    as_text_column.

-type attribute(CVU, CVV) :: no_attribute |
    {attr, lustre@vdom@vattr:attribute(CVV)} |
    {describe, description()} |
    {class, integer(), binary()} |
    {style_class, integer(), style()} |
    {align_y, v_align()} |
    {align_x, h_align()} |
    {width, length()} |
    {height, length()} |
    {nearby, location(), element(CVV)} |
    {transform_component, integer(), transform_component()} |
    {gleam_phantom, CVU}.

-type style() :: {style, binary(), list(property())} |
    {font_family, binary(), list(font())} |
    {font_size, integer()} |
    {single, binary(), binary(), binary()} |
    {colored, binary(), binary(), color()} |
    {spacing_style, binary(), integer(), integer()} |
    {border_width, binary(), integer(), integer(), integer(), integer()} |
    {padding_style, binary(), float(), float(), float(), float()} |
    {grid_template_style, {length(), length()}, list(length()), list(length())} |
    {grid_position, integer(), integer(), integer(), integer()} |
    {transform, transformation()} |
    {pseudo_selector, pseudo_class(), list(style())} |
    {transparency, binary(), float()} |
    {shadows, binary(), binary()}.

-type property() :: {property, binary(), binary()}.

-type aligned() :: unaligned |
    {aligned, gleam@option:option(h_align()), gleam@option:option(v_align())}.

-type h_align() :: left | center_x | right.

-type v_align() :: top | center_y | bottom.

-type length() :: {px, integer()} |
    content |
    {fill, integer()} |
    {min, integer(), length()} |
    {max, integer(), length()}.

-type color() :: {rgba, float(), float(), float(), float()}.

-type transformation() :: untransformed |
    {moved, {float(), float(), float()}} |
    {full_transform,
        {float(), float(), float()},
        {float(), float(), float()},
        {float(), float(), float()},
        float()}.

-type transform_component() :: {move_x, float()} |
    {move_y, float()} |
    {move_z, float()} |
    {move_x_y_z, {float(), float(), float()}} |
    {rotate, {float(), float(), float()}, float()} |
    {scale, {float(), float(), float()}}.

-type adjustment() :: {adjustment, float(), float(), float(), float()}.

-type font() :: serif |
    sans_serif |
    monospace |
    {typeface, binary()} |
    {import_font, binary(), binary()} |
    {font_with, binary(), gleam@option:option(adjustment()), list(variant())}.

-type variant() :: {variant_active, binary()} |
    {variant_off, binary()} |
    {variant_indexed, binary(), integer()}.

-type description() :: main |
    navigation |
    content_info |
    complementary |
    {heading, integer()} |
    {label, binary()} |
    live_polite |
    live_assertive |
    button |
    paragraph.

-type location() :: above | below | on_right | on_left | in_front | behind.

-type pseudo_class() :: focus | hover | active.

-type axis() :: x_axis | y_axis | all_axis.

-type node_name() :: generic |
    {node_name, binary()} |
    {embedded, binary(), binary()}.

-type children(CVW) :: {unkeyed, list(CVW)} | {keyed, list({binary(), CVW})}.

-type nearby_children(CVX) :: no_nearby_children |
    {children_behind, list(lustre@vdom@vnode:element(CVX))} |
    {children_in_front, list(lustre@vdom@vnode:element(CVX))} |
    {children_behind_and_in_front,
        list(lustre@vdom@vnode:element(CVX)),
        list(lustre@vdom@vnode:element(CVX))}.

-type gathered(CVY) :: {gathered,
        node_name(),
        list(lustre@vdom@vattr:attribute(CVY)),
        list(style()),
        nearby_children(CVY),
        integer()}.

-type render_mode() :: layout | no_static_style_sheet | with_virtual_css.

-type hover_setting() :: no_hover | allow_hover | force_hover.

-type focus_style() :: {focus_style,
        gleam@option:option(color()),
        gleam@option:option(shadow()),
        gleam@option:option(color())}.

-type shadow() :: {shadow,
        color(),
        {integer(), integer()},
        integer(),
        integer()}.

-type layout_option() :: {hover_option, hover_setting()} |
    {focus_style_option, focus_style()} |
    {render_mode_option, render_mode()}.

-type option_record() :: {option_record,
        hover_setting(),
        focus_style(),
        render_mode()}.

-type spacing() :: {spaced, binary(), integer(), integer()}.

-type padding() :: {padding, binary(), float(), float(), float(), float()}.

-type adjustment_calculation() :: {adjustment_calculation,
        float(),
        float(),
        float()}.

-file("src/lustre/stylish/internal/model.gleam", 453).
?DOC(false).
-spec add_node_name(binary(), node_name()) -> node_name().
add_node_name(New_node, Old) ->
    case Old of
        generic ->
            {node_name, New_node};

        {node_name, Name} ->
            {embedded, Name, New_node};

        {embedded, _, _} ->
            Old
    end.

-file("src/lustre/stylish/internal/model.gleam", 462).
?DOC(false).
-spec align_x_name(h_align()) -> binary().
align_x_name(Align) ->
    case Align of
        left ->
            <<<<(<<"ah"/utf8>>)/binary, " "/utf8>>/binary,
                (<<"al"/utf8>>)/binary>>;

        right ->
            <<<<(<<"ah"/utf8>>)/binary, " "/utf8>>/binary,
                (<<"ar"/utf8>>)/binary>>;

        center_x ->
            <<<<(<<"ah"/utf8>>)/binary, " "/utf8>>/binary,
                (<<"cx"/utf8>>)/binary>>
    end.

-file("src/lustre/stylish/internal/model.gleam", 471).
?DOC(false).
-spec align_y_name(v_align()) -> binary().
align_y_name(Align) ->
    case Align of
        top ->
            <<<<(<<"av"/utf8>>)/binary, " "/utf8>>/binary,
                (<<"at"/utf8>>)/binary>>;

        bottom ->
            <<<<(<<"av"/utf8>>)/binary, " "/utf8>>/binary,
                (<<"ab"/utf8>>)/binary>>;

        center_y ->
            <<<<(<<"av"/utf8>>)/binary, " "/utf8>>/binary,
                (<<"cy"/utf8>>)/binary>>
    end.

-file("src/lustre/stylish/internal/model.gleam", 753).
?DOC(false).
-spec float_class(float()) -> binary().
float_class(X) ->
    erlang:integer_to_binary(erlang:round(X * 255.0)).

-file("src/lustre/stylish/internal/model.gleam", 480).
?DOC(false).
-spec transform_class(transformation()) -> gleam@option:option(binary()).
transform_class(Transform) ->
    case Transform of
        untransformed ->
            none;

        {moved, {X, Y, Z}} ->
            {some,
                <<<<<<<<<<"mv-"/utf8, (float_class(X))/binary>>/binary,
                                "-"/utf8>>/binary,
                            (float_class(Y))/binary>>/binary,
                        "-"/utf8>>/binary,
                    (float_class(Z))/binary>>};

        {full_transform, {Tx, Ty, Tz}, {Sx, Sy, Sz}, {Ox, Oy, Oz}, Angle} ->
            {some,
                <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<"tfrm-"/utf8,
                                                                                            (float_class(
                                                                                                Tx
                                                                                            ))/binary>>/binary,
                                                                                        "-"/utf8>>/binary,
                                                                                    (float_class(
                                                                                        Ty
                                                                                    ))/binary>>/binary,
                                                                                "-"/utf8>>/binary,
                                                                            (float_class(
                                                                                Tz
                                                                            ))/binary>>/binary,
                                                                        "-"/utf8>>/binary,
                                                                    (float_class(
                                                                        Sx
                                                                    ))/binary>>/binary,
                                                                "-"/utf8>>/binary,
                                                            (float_class(Sy))/binary>>/binary,
                                                        "-"/utf8>>/binary,
                                                    (float_class(Sz))/binary>>/binary,
                                                "-"/utf8>>/binary,
                                            (float_class(Ox))/binary>>/binary,
                                        "-"/utf8>>/binary,
                                    (float_class(Oy))/binary>>/binary,
                                "-"/utf8>>/binary,
                            (float_class(Oz))/binary>>/binary,
                        "-"/utf8>>/binary,
                    (float_class(Angle))/binary>>}
    end.

-file("src/lustre/stylish/internal/model.gleam", 519).
?DOC(false).
-spec transform_value(transformation()) -> gleam@option:option(binary()).
transform_value(Transform) ->
    case Transform of
        untransformed ->
            none;

        {moved, {X, Y, Z}} ->
            {some,
                <<<<<<<<<<<<"translate3d("/utf8,
                                        (gleam_stdlib:float_to_string(X))/binary>>/binary,
                                    "px, "/utf8>>/binary,
                                (gleam_stdlib:float_to_string(Y))/binary>>/binary,
                            "px, "/utf8>>/binary,
                        (gleam_stdlib:float_to_string(Z))/binary>>/binary,
                    "px)"/utf8>>};

        {full_transform, {Tx, Ty, Tz}, {Sx, Sy, Sz}, {Ox, Oy, Oz}, Angle} ->
            Translate = <<<<<<<<<<<<"translate3d("/utf8,
                                    (gleam_stdlib:float_to_string(Tx))/binary>>/binary,
                                "px, "/utf8>>/binary,
                            (gleam_stdlib:float_to_string(Ty))/binary>>/binary,
                        "px, "/utf8>>/binary,
                    (gleam_stdlib:float_to_string(Tz))/binary>>/binary,
                "px)"/utf8>>,
            Scale = <<<<<<<<<<<<"scale3d("/utf8,
                                    (gleam_stdlib:float_to_string(Sx))/binary>>/binary,
                                ", "/utf8>>/binary,
                            (gleam_stdlib:float_to_string(Sy))/binary>>/binary,
                        ", "/utf8>>/binary,
                    (gleam_stdlib:float_to_string(Sz))/binary>>/binary,
                ")"/utf8>>,
            Rotate = <<<<<<<<<<<<<<<<"rotate3d("/utf8,
                                            (gleam_stdlib:float_to_string(Ox))/binary>>/binary,
                                        ", "/utf8>>/binary,
                                    (gleam_stdlib:float_to_string(Oy))/binary>>/binary,
                                ", "/utf8>>/binary,
                            (gleam_stdlib:float_to_string(Oz))/binary>>/binary,
                        ", "/utf8>>/binary,
                    (gleam_stdlib:float_to_string(Angle))/binary>>/binary,
                "rad)"/utf8>>,
            {some,
                <<<<<<<<Translate/binary, " "/utf8>>/binary, Scale/binary>>/binary,
                        " "/utf8>>/binary,
                    Rotate/binary>>}
    end.

-file("src/lustre/stylish/internal/model.gleam", 565).
?DOC(false).
-spec compose_transformation(transformation(), transform_component()) -> transformation().
compose_transformation(Transform, Component) ->
    case Transform of
        untransformed ->
            case Component of
                {move_x, X} ->
                    {moved, {X, +0.0, +0.0}};

                {move_y, Y} ->
                    {moved, {+0.0, Y, +0.0}};

                {move_z, Z} ->
                    {moved, {+0.0, +0.0, Z}};

                {move_x_y_z, Xyz} ->
                    {moved, Xyz};

                {rotate, Xyz@1, Angle} ->
                    {full_transform,
                        {+0.0, +0.0, +0.0},
                        {1.0, 1.0, 1.0},
                        Xyz@1,
                        Angle};

                {scale, Xyz@2} ->
                    {full_transform,
                        {+0.0, +0.0, +0.0},
                        Xyz@2,
                        {+0.0, +0.0, 1.0},
                        +0.0}
            end;

        {moved, {X@1, Y@1, Z@1}} ->
            case Component of
                {move_x, New_x} ->
                    {moved, {New_x, Y@1, Z@1}};

                {move_y, New_y} ->
                    {moved, {X@1, New_y, Z@1}};

                {move_z, New_z} ->
                    {moved, {X@1, Y@1, New_z}};

                {move_x_y_z, Xyz@3} ->
                    {moved, Xyz@3};

                {rotate, Xyz@4, Angle@1} ->
                    {full_transform,
                        {X@1, Y@1, Z@1},
                        {1.0, 1.0, 1.0},
                        Xyz@4,
                        Angle@1};

                {scale, Scale} ->
                    {full_transform,
                        {X@1, Y@1, Z@1},
                        Scale,
                        {+0.0, +0.0, 1.0},
                        +0.0}
            end;

        {full_transform, {X@2, Y@2, Z@2}, Scaled, Origin, Angle@2} ->
            case Component of
                {move_x, New_x@1} ->
                    {full_transform,
                        {New_x@1, Y@2, Z@2},
                        Scaled,
                        Origin,
                        Angle@2};

                {move_y, New_y@1} ->
                    {full_transform,
                        {X@2, New_y@1, Z@2},
                        Scaled,
                        Origin,
                        Angle@2};

                {move_z, New_z@1} ->
                    {full_transform,
                        {X@2, Y@2, New_z@1},
                        Scaled,
                        Origin,
                        Angle@2};

                {move_x_y_z, New_move} ->
                    {full_transform, New_move, Scaled, Origin, Angle@2};

                {rotate, New_origin, New_angle} ->
                    {full_transform,
                        {X@2, Y@2, Z@2},
                        Scaled,
                        New_origin,
                        New_angle};

                {scale, New_scale} ->
                    {full_transform,
                        {X@2, Y@2, Z@2},
                        New_scale,
                        Origin,
                        Angle@2}
            end
    end.

-file("src/lustre/stylish/internal/model.gleam", 605).
?DOC(false).
-spec skippable(integer(), style()) -> boolean().
skippable(Flag, Style_val) ->
    case Flag =:= 134217728 of
        true ->
            case Style_val of
                {single, _, _, Val} ->
                    case Val of
                        <<"0px"/utf8>> ->
                            true;

                        <<"1px"/utf8>> ->
                            true;

                        <<"2px"/utf8>> ->
                            true;

                        <<"3px"/utf8>> ->
                            true;

                        <<"4px"/utf8>> ->
                            true;

                        <<"5px"/utf8>> ->
                            true;

                        <<"6px"/utf8>> ->
                            true;

                        _ ->
                            false
                    end;

                _ ->
                    false
            end;

        false ->
            case Style_val of
                {font_size, I} ->
                    (I >= 8) andalso (I =< 32);

                {padding_style, _, T, R, B, L} ->
                    ((((T =:= B) andalso (T =:= R)) andalso (T =:= L)) andalso (T
                    >= +0.0))
                    andalso (T =< 24.0);

                _ ->
                    false
            end
    end.

-file("src/lustre/stylish/internal/model.gleam", 627).
?DOC(false).
-spec render_width(length()) -> {integer(), binary(), list(style())}.
render_width(W) ->
    case W of
        {px, Px} ->
            {0,
                <<<<(<<"we"/utf8>>)/binary, " width-px-"/utf8>>/binary,
                    (erlang:integer_to_binary(Px))/binary>>,
                [{single,
                        <<"width-px-"/utf8,
                            (erlang:integer_to_binary(Px))/binary>>,
                        <<"width"/utf8>>,
                        <<(erlang:integer_to_binary(Px))/binary, "px"/utf8>>}]};

        content ->
            {lustre@stylish@internal@flag:add(274877906944, 0),
                <<"wc"/utf8>>,
                []};

        {fill, Portion} ->
            case Portion =:= 1 of
                true ->
                    {lustre@stylish@internal@flag:add(549755813888, 0),
                        <<"wf"/utf8>>,
                        []};

                false ->
                    {lustre@stylish@internal@flag:add(549755813888, 0),
                        <<<<(<<"wfp"/utf8>>)/binary, " width-fill-"/utf8>>/binary,
                            (erlang:integer_to_binary(Portion))/binary>>,
                        [{single,
                                <<<<<<<<(<<"s"/utf8>>)/binary, "."/utf8>>/binary,
                                            (<<"r"/utf8>>)/binary>>/binary,
                                        " > "/utf8>>/binary,
                                    (lustre@stylish@internal@style:dot(
                                        <<"width-fill-"/utf8,
                                            (erlang:integer_to_binary(Portion))/binary>>
                                    ))/binary>>,
                                <<"flex-grow"/utf8>>,
                                erlang:integer_to_binary(Portion * 100000)}]}
            end;

        {min, Min_size, Len} ->
            Class = <<"min-width-"/utf8,
                (erlang:integer_to_binary(Min_size))/binary>>,
            Style_val = {single,
                Class,
                <<"min-width"/utf8>>,
                <<(erlang:integer_to_binary(Min_size))/binary, "px"/utf8>>},
            {New_flag, New_attrs, New_style} = render_width(Len),
            {lustre@stylish@internal@flag:add(17592186044416, New_flag),
                <<<<Class/binary, " "/utf8>>/binary, New_attrs/binary>>,
                [Style_val | New_style]};

        {max, Max_size, Len@1} ->
            Class@1 = <<"max-width-"/utf8,
                (erlang:integer_to_binary(Max_size))/binary>>,
            Style_val@1 = {single,
                Class@1,
                <<"max-width"/utf8>>,
                <<(erlang:integer_to_binary(Max_size))/binary, "px"/utf8>>},
            {New_flag@1, New_attrs@1, New_style@1} = render_width(Len@1),
            {lustre@stylish@internal@flag:add(17592186044416, New_flag@1),
                <<<<Class@1/binary, " "/utf8>>/binary, New_attrs@1/binary>>,
                [Style_val@1 | New_style@1]}
    end.

-file("src/lustre/stylish/internal/model.gleam", 688).
?DOC(false).
-spec render_height(length()) -> {integer(), binary(), list(style())}.
render_height(H) ->
    case H of
        {px, Px} ->
            Val = erlang:integer_to_binary(Px),
            Name = <<"height-px-"/utf8, Val/binary>>,
            {0,
                <<<<(<<"he"/utf8>>)/binary, " "/utf8>>/binary, Name/binary>>,
                [{single, Name, <<"height"/utf8>>, <<Val/binary, "px"/utf8>>}]};

        content ->
            {lustre@stylish@internal@flag:add(68719476736, 0),
                <<"hc"/utf8>>,
                []};

        {fill, Portion} ->
            case Portion =:= 1 of
                true ->
                    {lustre@stylish@internal@flag:add(137438953472, 0),
                        <<"hf"/utf8>>,
                        []};

                false ->
                    {lustre@stylish@internal@flag:add(137438953472, 0),
                        <<<<(<<"hfp"/utf8>>)/binary, " height-fill-"/utf8>>/binary,
                            (erlang:integer_to_binary(Portion))/binary>>,
                        [{single,
                                <<<<<<<<(<<"s"/utf8>>)/binary, "."/utf8>>/binary,
                                            (<<"c"/utf8>>)/binary>>/binary,
                                        " > "/utf8>>/binary,
                                    (lustre@stylish@internal@style:dot(
                                        <<"height-fill-"/utf8,
                                            (erlang:integer_to_binary(Portion))/binary>>
                                    ))/binary>>,
                                <<"flex-grow"/utf8>>,
                                erlang:integer_to_binary(Portion * 100000)}]}
            end;

        {min, Min_size, Len} ->
            Class = <<"min-height-"/utf8,
                (erlang:integer_to_binary(Min_size))/binary>>,
            Style_val = {single,
                Class,
                <<"min-height"/utf8>>,
                <<(erlang:integer_to_binary(Min_size))/binary,
                    "px !important"/utf8>>},
            {New_flag, New_attrs, New_style} = render_height(Len),
            {lustre@stylish@internal@flag:add(35184372088832, New_flag),
                <<<<Class/binary, " "/utf8>>/binary, New_attrs/binary>>,
                [Style_val | New_style]};

        {max, Max_size, Len@1} ->
            Class@1 = <<"max-height-"/utf8,
                (erlang:integer_to_binary(Max_size))/binary>>,
            Style_val@1 = {single,
                Class@1,
                <<"max-height"/utf8>>,
                <<(erlang:integer_to_binary(Max_size))/binary, "px"/utf8>>},
            {New_flag@1, New_attrs@1, New_style@1} = render_height(Len@1),
            {lustre@stylish@internal@flag:add(35184372088832, New_flag@1),
                <<<<Class@1/binary, " "/utf8>>/binary, New_attrs@1/binary>>,
                [Style_val@1 | New_style@1]}
    end.

-file("src/lustre/stylish/internal/model.gleam", 758).
?DOC(false).
-spec format_color(color()) -> binary().
format_color(Color) ->
    {rgba, Red, Green, Blue, Alpha} = Color,
    <<<<<<<<<<<<<<<<"rgba("/utf8,
                                    (erlang:integer_to_binary(
                                        erlang:round(Red * 255.0)
                                    ))/binary>>/binary,
                                ","/utf8>>/binary,
                            (erlang:integer_to_binary(
                                erlang:round(Green * 255.0)
                            ))/binary>>/binary,
                        ","/utf8>>/binary,
                    (erlang:integer_to_binary(erlang:round(Blue * 255.0)))/binary>>/binary,
                ","/utf8>>/binary,
            (gleam_stdlib:float_to_string(Alpha))/binary>>/binary,
        ")"/utf8>>.

-file("src/lustre/stylish/internal/model.gleam", 772).
?DOC(false).
-spec format_color_class(color()) -> binary().
format_color_class(Color) ->
    {rgba, Red, Green, Blue, Alpha} = Color,
    <<<<<<<<<<<<(float_class(Red))/binary, "-"/utf8>>/binary,
                        (float_class(Green))/binary>>/binary,
                    "-"/utf8>>/binary,
                (float_class(Blue))/binary>>/binary,
            "-"/utf8>>/binary,
        (float_class(Alpha))/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 784).
?DOC(false).
-spec spacing_name(integer(), integer()) -> binary().
spacing_name(X, Y) ->
    <<<<<<"spacing-"/utf8, (erlang:integer_to_binary(X))/binary>>/binary,
            "-"/utf8>>/binary,
        (erlang:integer_to_binary(Y))/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 789).
?DOC(false).
-spec padding_name_float(float(), float(), float(), float()) -> binary().
padding_name_float(Top, Right, Bottom, Left) ->
    <<<<<<<<<<<<<<"pad-"/utf8,
                                (erlang:integer_to_binary(erlang:round(Top)))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(erlang:round(Right)))/binary>>/binary,
                    "-"/utf8>>/binary,
                (erlang:integer_to_binary(erlang:round(Bottom)))/binary>>/binary,
            "-"/utf8>>/binary,
        (erlang:integer_to_binary(erlang:round(Left)))/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 806).
?DOC(false).
-spec length_class_name(length()) -> binary().
length_class_name(X) ->
    case X of
        {px, Px} ->
            <<(erlang:integer_to_binary(Px))/binary, "px"/utf8>>;

        content ->
            <<"auto"/utf8>>;

        {fill, I} ->
            <<(erlang:integer_to_binary(I))/binary, "fr"/utf8>>;

        {min, Min, Len} ->
            <<<<"min"/utf8, (erlang:integer_to_binary(Min))/binary>>/binary,
                (length_class_name(Len))/binary>>;

        {max, Max, Len@1} ->
            <<<<"max"/utf8, (erlang:integer_to_binary(Max))/binary>>/binary,
                (length_class_name(Len@1))/binary>>
    end.

-file("src/lustre/stylish/internal/model.gleam", 817).
?DOC(false).
-spec format_drop_shadow(shadow()) -> binary().
format_drop_shadow(Shadow) ->
    {shadow, Color, {Offset_x, Offset_y}, Blur, _} = Shadow,
    gleam@string:join(
        [<<(gleam_stdlib:float_to_string(erlang:float(Offset_x)))/binary,
                "px"/utf8>>,
            <<(gleam_stdlib:float_to_string(erlang:float(Offset_y)))/binary,
                "px"/utf8>>,
            <<(gleam_stdlib:float_to_string(erlang:float(Blur)))/binary,
                "px"/utf8>>,
            format_color(Color)],
        <<" "/utf8>>
    ).

-file("src/lustre/stylish/internal/model.gleam", 831).
?DOC(false).
-spec format_text_shadow(shadow()) -> binary().
format_text_shadow(Shadow) ->
    {shadow, Color, {Offset_x, Offset_y}, Blur, _} = Shadow,
    gleam@string:join(
        [<<(gleam_stdlib:float_to_string(erlang:float(Offset_x)))/binary,
                "px"/utf8>>,
            <<(gleam_stdlib:float_to_string(erlang:float(Offset_y)))/binary,
                "px"/utf8>>,
            <<(gleam_stdlib:float_to_string(erlang:float(Blur)))/binary,
                "px"/utf8>>,
            format_color(Color)],
        <<" "/utf8>>
    ).

-file("src/lustre/stylish/internal/model.gleam", 845).
?DOC(false).
-spec get_style_name(style()) -> binary().
get_style_name(Style_val) ->
    case Style_val of
        {shadows, Name, _} ->
            Name;

        {transparency, Name@1, _} ->
            Name@1;

        {style, Class, _} ->
            Class;

        {font_family, Name@2, _} ->
            Name@2;

        {font_size, I} ->
            <<"font-size-"/utf8, (erlang:integer_to_binary(I))/binary>>;

        {single, Class@1, _, _} ->
            Class@1;

        {colored, Class@2, _, _} ->
            Class@2;

        {spacing_style, Classes, _, _} ->
            Classes;

        {padding_style, Classes@1, _, _, _, _} ->
            Classes@1;

        {border_width, Classes@2, _, _, _, _} ->
            Classes@2;

        {grid_template_style, Spacing, Columns, Rows} ->
            <<<<<<<<<<<<<<"grid-rows-"/utf8,
                                        (gleam@string:join(
                                            gleam@list:map(
                                                Rows,
                                                fun length_class_name/1
                                            ),
                                            <<"-"/utf8>>
                                        ))/binary>>/binary,
                                    "-cols-"/utf8>>/binary,
                                (gleam@string:join(
                                    gleam@list:map(
                                        Columns,
                                        fun length_class_name/1
                                    ),
                                    <<"-"/utf8>>
                                ))/binary>>/binary,
                            "-space-x-"/utf8>>/binary,
                        (length_class_name(erlang:element(1, Spacing)))/binary>>/binary,
                    "-space-y-"/utf8>>/binary,
                (length_class_name(erlang:element(2, Spacing)))/binary>>;

        {grid_position, Row, Col, Width, Height} ->
            <<<<<<<<<<<<<<"gp grid-pos-"/utf8,
                                        (erlang:integer_to_binary(Row))/binary>>/binary,
                                    "-"/utf8>>/binary,
                                (erlang:integer_to_binary(Col))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(Width))/binary>>/binary,
                    "-"/utf8>>/binary,
                (erlang:integer_to_binary(Height))/binary>>;

        {pseudo_selector, Selector, Sub_style} ->
            Name@3 = case Selector of
                focus ->
                    <<"fs"/utf8>>;

                hover ->
                    <<"hv"/utf8>>;

                active ->
                    <<"act"/utf8>>
            end,
            _pipe = Sub_style,
            _pipe@1 = gleam@list:map(
                _pipe,
                fun(Sty) -> case get_style_name(Sty) of
                        <<""/utf8>> ->
                            <<""/utf8>>;

                        Style_name ->
                            <<<<Style_name/binary, "-"/utf8>>/binary,
                                Name@3/binary>>
                    end end
            ),
            gleam@string:join(_pipe@1, <<" "/utf8>>);

        {transform, X} ->
            gleam@option:unwrap(transform_class(X), <<""/utf8>>)
    end.

-file("src/lustre/stylish/internal/model.gleam", 1592).
?DOC(false).
-spec add_children(list(lustre@vdom@vnode:element(CWY)), nearby_children(CWY)) -> list(lustre@vdom@vnode:element(CWY)).
add_children(Existing, Nearby_children) ->
    case Nearby_children of
        no_nearby_children ->
            Existing;

        {children_behind, Behind} ->
            lists:append(Behind, Existing);

        {children_in_front, In_front} ->
            lists:append(Existing, In_front);

        {children_behind_and_in_front, Behind@1, In_front@1} ->
            _pipe = lists:append(Behind@1, Existing),
            lists:append(_pipe, In_front@1)
    end.

-file("src/lustre/stylish/internal/model.gleam", 2167).
?DOC(false).
-spec font_adjustment_rules(adjustment_calculation()) -> {list({binary(),
        binary()}),
    list({binary(), binary()})}.
font_adjustment_rules(Calc) ->
    Parent_rules = [{<<"display"/utf8>>, <<"block"/utf8>>}],
    Text_rules = [{<<"display"/utf8>>, <<"inline-block"/utf8>>},
        {<<"line-height"/utf8>>,
            gleam_stdlib:float_to_string(erlang:element(3, Calc))},
        {<<"vertical-align"/utf8>>,
            <<(gleam_stdlib:float_to_string(erlang:element(2, Calc)))/binary,
                "em"/utf8>>},
        {<<"font-size"/utf8>>,
            <<(gleam_stdlib:float_to_string(erlang:element(4, Calc)))/binary,
                "em"/utf8>>}],
    {Parent_rules, Text_rules}.

-file("src/lustre/stylish/internal/model.gleam", 2198).
?DOC(false).
-spec bracket(binary(), list({binary(), binary()})) -> binary().
bracket(Selector, Rules) ->
    Rendered_pairs = begin
        _pipe = gleam@list:map(
            Rules,
            fun(Pair) ->
                {Name, Val} = Pair,
                <<<<<<Name/binary, ": "/utf8>>/binary, Val/binary>>/binary,
                    ";"/utf8>>
            end
        ),
        gleam@string:join(_pipe, <<""/utf8>>)
    end,
    <<<<<<Selector/binary, " {"/utf8>>/binary, Rendered_pairs/binary>>/binary,
        "}"/utf8>>.

-file("src/lustre/stylish/internal/model.gleam", 2210).
?DOC(false).
-spec font_rule(
    binary(),
    binary(),
    {list({binary(), binary()}), list({binary(), binary()})}
) -> list(binary()).
font_rule(Name, Modifier, Parent_and_text) ->
    {Parent_adj, Text_adjustment} = Parent_and_text,
    [bracket(
            <<<<<<<<<<<<<<<<"."/utf8, Name/binary>>/binary, "."/utf8>>/binary,
                                    Modifier/binary>>/binary,
                                ", "/utf8>>/binary,
                            "."/utf8>>/binary,
                        Name/binary>>/binary,
                    " ."/utf8>>/binary,
                Modifier/binary>>,
            Parent_adj
        ),
        bracket(
            <<<<<<<<<<<<<<<<<<<<<<"."/utf8, Name/binary>>/binary, "."/utf8>>/binary,
                                                Modifier/binary>>/binary,
                                            "> ."/utf8>>/binary,
                                        (<<"t"/utf8>>)/binary>>/binary,
                                    ", ."/utf8>>/binary,
                                Name/binary>>/binary,
                            " ."/utf8>>/binary,
                        Modifier/binary>>/binary,
                    " > ."/utf8>>/binary,
                (<<"t"/utf8>>)/binary>>,
            Text_adjustment
        )].

-file("src/lustre/stylish/internal/model.gleam", 2241).
?DOC(false).
-spec render_font_adjustment_rule(
    binary(),
    {adjustment_calculation(), adjustment_calculation()},
    binary()
) -> binary().
render_font_adjustment_rule(Font_to_adjust, Adjustment, Other_font_name) ->
    Name = case Font_to_adjust =:= Other_font_name of
        true ->
            Font_to_adjust;

        false ->
            <<<<Other_font_name/binary, " ."/utf8>>/binary,
                Font_to_adjust/binary>>
    end,
    {Full, Capital} = Adjustment,
    Full_rules = font_rule(Name, <<"fs"/utf8>>, font_adjustment_rules(Full)),
    Capital_rules = font_rule(
        Name,
        <<"cap"/utf8>>,
        font_adjustment_rules(Capital)
    ),
    gleam@string:join(lists:append(Capital_rules, Full_rules), <<" "/utf8>>).

-file("src/lustre/stylish/internal/model.gleam", 2262).
?DOC(false).
-spec render_null_adjustment_rule(binary(), binary()) -> binary().
render_null_adjustment_rule(Font_to_adjust, Other_font_name) ->
    Name = case Font_to_adjust =:= Other_font_name of
        true ->
            Font_to_adjust;

        false ->
            <<<<Other_font_name/binary, " ."/utf8>>/binary,
                Font_to_adjust/binary>>
    end,
    gleam@string:join(
        [bracket(
                <<<<<<<<<<<<<<<<"."/utf8, Name/binary>>/binary, "."/utf8>>/binary,
                                        (<<"cap"/utf8>>)/binary>>/binary,
                                    ", "/utf8>>/binary,
                                "."/utf8>>/binary,
                            Name/binary>>/binary,
                        " ."/utf8>>/binary,
                    (<<"cap"/utf8>>)/binary>>,
                [{<<"line-height"/utf8>>, <<"1"/utf8>>}]
            ),
            bracket(
                <<<<<<<<<<<<<<<<<<<<<<"."/utf8, Name/binary>>/binary, "."/utf8>>/binary,
                                                    (<<"cap"/utf8>>)/binary>>/binary,
                                                "> ."/utf8>>/binary,
                                            (<<"t"/utf8>>)/binary>>/binary,
                                        ", ."/utf8>>/binary,
                                    Name/binary>>/binary,
                                " ."/utf8>>/binary,
                            (<<"cap"/utf8>>)/binary>>/binary,
                        " > ."/utf8>>/binary,
                    (<<"t"/utf8>>)/binary>>,
                [{<<"vertical-align"/utf8>>, <<"0"/utf8>>},
                    {<<"line-height"/utf8>>, <<"1"/utf8>>}]
            )],
        <<" "/utf8>>
    ).

-file("src/lustre/stylish/internal/model.gleam", 2105).
?DOC(false).
-spec convert_adjustment(adjustment()) -> {adjustment_calculation(),
    adjustment_calculation()}.
convert_adjustment(Adjustment) ->
    Lines = [erlang:element(2, Adjustment),
        erlang:element(4, Adjustment),
        erlang:element(5, Adjustment),
        erlang:element(3, Adjustment)],
    Ascender = gleam@list:fold(
        Lines,
        erlang:element(2, Adjustment),
        fun(Acc, X) -> case X > Acc of
                true ->
                    X;

                false ->
                    Acc
            end end
    ),
    Descender = gleam@list:fold(
        Lines,
        erlang:element(5, Adjustment),
        fun(Acc@1, X@1) -> case X@1 < Acc@1 of
                true ->
                    X@1;

                false ->
                    Acc@1
            end end
    ),
    New_baseline = begin
        _pipe = Lines,
        _pipe@1 = gleam@list:filter(
            _pipe,
            fun(X@2) -> gleam@float:absolute_value(X@2 - Descender) > 0.0001 end
        ),
        gleam@list:fold(
            _pipe@1,
            erlang:element(4, Adjustment),
            fun(Acc@2, X@3) -> case X@3 < Acc@2 of
                    true ->
                        X@3;

                    false ->
                        Acc@2
                end end
        )
    end,
    Capital_size = case (Ascender - New_baseline) of
        +0.0 -> +0.0;
        -0.0 -> -0.0;
        Gleam@denominator -> 1.0 / Gleam@denominator
    end,
    Capital_vertical = 1.0 - Ascender,
    Full_size = case (Ascender - Descender) of
        +0.0 -> +0.0;
        -0.0 -> -0.0;
        Gleam@denominator@1 -> 1.0 / Gleam@denominator@1
    end,
    Full_vertical = 1.0 - Ascender,
    Full = {adjustment_calculation, Full_vertical, case Full_size of
            +0.0 -> +0.0;
            -0.0 -> -0.0;
            Gleam@denominator@2 -> (Ascender - Descender) / Gleam@denominator@2
        end, Full_size},
    Capital = {adjustment_calculation, Capital_vertical, case Capital_size of
            +0.0 -> +0.0;
            -0.0 -> -0.0;
            Gleam@denominator@3 -> (Ascender - New_baseline) / Gleam@denominator@3
        end, Capital_size},
    {Full, Capital}.

-file("src/lustre/stylish/internal/model.gleam", 2183).
?DOC(false).
-spec typeface_adjustment(list(font())) -> gleam@option:option({adjustment_calculation(),
    adjustment_calculation()}).
typeface_adjustment(Typefaces) ->
    gleam@list:fold_until(Typefaces, none, fun(_, Face) -> case Face of
                {font_with, _, {some, Adj}, _} ->
                    {Full, Capital} = convert_adjustment(Adj),
                    {stop, {some, {Full, Capital}}};

                _ ->
                    {continue, none}
            end end).

-file("src/lustre/stylish/internal/model.gleam", 2306).
?DOC(false).
-spec render_top_level_values(list({binary(), list(font())})) -> binary().
render_top_level_values(Rules) ->
    case Rules of
        [] ->
            <<""/utf8>>;

        _ ->
            Font_imports = begin
                _pipe@3 = gleam@list:map(
                    Rules,
                    fun(Pair) ->
                        {_, Typefaces} = Pair,
                        _pipe = Typefaces,
                        _pipe@1 = gleam@list:filter(
                            _pipe,
                            fun(Font) -> case Font of
                                    {import_font, _, _} ->
                                        true;

                                    _ ->
                                        false
                                end end
                        ),
                        _pipe@2 = gleam@list:map(
                            _pipe@1,
                            fun(Font@1) -> case Font@1 of
                                    {import_font, _, Url} ->
                                        <<<<"@import url('"/utf8, Url/binary>>/binary,
                                            "');"/utf8>>;

                                    _ ->
                                        <<""/utf8>>
                                end end
                        ),
                        gleam@string:join(_pipe@2, <<"\n"/utf8>>)
                    end
                ),
                gleam@string:join(_pipe@3, <<"\n"/utf8>>)
            end,
            All_names = gleam@list:map(
                Rules,
                fun(Pair@1) -> erlang:element(1, Pair@1) end
            ),
            Font_adjustments = begin
                _pipe@6 = gleam@list:map(
                    Rules,
                    fun(Pair@2) ->
                        {Name, Typefaces@1} = Pair@2,
                        case typeface_adjustment(Typefaces@1) of
                            none ->
                                _pipe@4 = gleam@list:map(
                                    All_names,
                                    fun(Other_name) ->
                                        render_null_adjustment_rule(
                                            Name,
                                            Other_name
                                        )
                                    end
                                ),
                                gleam@string:join(_pipe@4, <<""/utf8>>);

                            {some, Adjustment} ->
                                _pipe@5 = gleam@list:map(
                                    All_names,
                                    fun(Other_name@1) ->
                                        render_font_adjustment_rule(
                                            Name,
                                            Adjustment,
                                            Other_name@1
                                        )
                                    end
                                ),
                                gleam@string:join(_pipe@5, <<""/utf8>>)
                        end
                    end
                ),
                gleam@string:join(_pipe@6, <<"\n"/utf8>>)
            end,
            <<<<Font_imports/binary, "\n"/utf8>>/binary,
                Font_adjustments/binary>>
    end.

-file("src/lustre/stylish/internal/model.gleam", 2092).
?DOC(false).
-spec top_level_value(style()) -> gleam@option:option({binary(), list(font())}).
top_level_value(Rule) ->
    case Rule of
        {font_family, Name, Typefaces} ->
            {some, {Name, Typefaces}};

        _ ->
            none
    end.

-file("src/lustre/stylish/internal/model.gleam", 2767).
?DOC(false).
-spec render_style(
    option_record(),
    gleam@option:option(pseudo_class()),
    binary(),
    list(property())
) -> binary().
render_style(Opts, Maybe_pseudo, Selector, Props) ->
    Rendered_props = gleam@list:fold(
        Props,
        <<""/utf8>>,
        fun(Acc, Prop) ->
            {property, Key, Val} = Prop,
            <<<<<<<<<<Acc/binary, "\n  "/utf8>>/binary, Key/binary>>/binary,
                        ": "/utf8>>/binary,
                    Val/binary>>/binary,
                ";"/utf8>>
        end
    ),
    case Maybe_pseudo of
        none ->
            <<<<<<Selector/binary, " {"/utf8>>/binary, Rendered_props/binary>>/binary,
                "\n}\n"/utf8>>;

        {some, Pseudo} ->
            case Pseudo of
                hover ->
                    case erlang:element(2, Opts) of
                        no_hover ->
                            <<""/utf8>>;

                        force_hover ->
                            <<<<<<Selector/binary, "-hv {"/utf8>>/binary,
                                    Rendered_props/binary>>/binary,
                                "\n}\n"/utf8>>;

                        allow_hover ->
                            <<<<<<Selector/binary, "-hv:hover {"/utf8>>/binary,
                                    Rendered_props/binary>>/binary,
                                "\n}\n"/utf8>>
                    end;

                focus ->
                    <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<Selector/binary,
                                                                                                        "-fs:focus {"/utf8>>/binary,
                                                                                                    Rendered_props/binary>>/binary,
                                                                                                "\n}\n"/utf8>>/binary,
                                                                                            "."/utf8>>/binary,
                                                                                        (<<"s"/utf8>>)/binary>>/binary,
                                                                                    ":focus "/utf8>>/binary,
                                                                                Selector/binary>>/binary,
                                                                            "-fs {"/utf8>>/binary,
                                                                        Rendered_props/binary>>/binary,
                                                                    "\n}\n"/utf8>>/binary,
                                                                Selector/binary>>/binary,
                                                            "-fs:focus-within {"/utf8>>/binary,
                                                        Rendered_props/binary>>/binary,
                                                    "\n}\n"/utf8>>/binary,
                                                ".ui-slide-bar:focus + "/utf8>>/binary,
                                            (lustre@stylish@internal@style:dot(
                                                <<"s"/utf8>>
                                            ))/binary>>/binary,
                                        " .focusable-thumb"/utf8>>/binary,
                                    Selector/binary>>/binary,
                                "-fs {"/utf8>>/binary,
                            Rendered_props/binary>>/binary,
                        "\n}\n"/utf8>>;

                active ->
                    <<<<<<Selector/binary, "-act:active {"/utf8>>/binary,
                            Rendered_props/binary>>/binary,
                        "\n}\n"/utf8>>
            end
    end.

-file("src/lustre/stylish/internal/model.gleam", 2403).
?DOC(false).
-spec to_grid_length(
    gleam@option:option(integer()),
    gleam@option:option(integer()),
    length()
) -> binary().
to_grid_length(Minimum, Maximum, Length) ->
    case Length of
        {px, Px} ->
            <<(erlang:integer_to_binary(Px))/binary, "px"/utf8>>;

        content ->
            case {Minimum, Maximum} of
                {none, none} ->
                    <<"max-content"/utf8>>;

                {{some, Min_size}, none} ->
                    <<<<"minmax("/utf8,
                            (erlang:integer_to_binary(Min_size))/binary>>/binary,
                        "px, max-content)"/utf8>>;

                {none, {some, Max_size}} ->
                    <<<<"minmax(max-content, "/utf8,
                            (erlang:integer_to_binary(Max_size))/binary>>/binary,
                        "px)"/utf8>>;

                {{some, Min_size@1}, {some, Max_size@1}} ->
                    <<<<<<<<"minmax("/utf8,
                                    (erlang:integer_to_binary(Min_size@1))/binary>>/binary,
                                "px, "/utf8>>/binary,
                            (erlang:integer_to_binary(Max_size@1))/binary>>/binary,
                        "px)"/utf8>>
            end;

        {fill, I} ->
            case {Minimum, Maximum} of
                {none, none} ->
                    <<(erlang:integer_to_binary(I))/binary, "fr"/utf8>>;

                {{some, Min_size@2}, none} ->
                    <<<<<<<<"minmax("/utf8,
                                    (erlang:integer_to_binary(Min_size@2))/binary>>/binary,
                                "px, "/utf8>>/binary,
                            (erlang:integer_to_binary(I))/binary>>/binary,
                        "fr)"/utf8>>;

                {none, {some, Max_size@2}} ->
                    <<<<"minmax(max-content, "/utf8,
                            (erlang:integer_to_binary(Max_size@2))/binary>>/binary,
                        "px)"/utf8>>;

                {{some, Min_size@3}, {some, Max_size@3}} ->
                    <<<<<<<<"minmax("/utf8,
                                    (erlang:integer_to_binary(Min_size@3))/binary>>/binary,
                                "px, "/utf8>>/binary,
                            (erlang:integer_to_binary(Max_size@3))/binary>>/binary,
                        "px)"/utf8>>
            end;

        {min, M, Len} ->
            to_grid_length({some, M}, Maximum, Len);

        {max, M@1, Len@1} ->
            to_grid_length(Minimum, {some, M@1}, Len@1)
    end.

-file("src/lustre/stylish/internal/model.gleam", 2386).
?DOC(false).
-spec is_small_caps(variant()) -> boolean().
is_small_caps(Variant) ->
    case Variant of
        {variant_active, Name} ->
            Name =:= <<"smcp"/utf8>>;

        {variant_off, _} ->
            false;

        {variant_indexed, Name@1, Index} ->
            (Name@1 =:= <<"smcp"/utf8>>) andalso (Index =:= 1)
    end.

-file("src/lustre/stylish/internal/model.gleam", 2395).
?DOC(false).
-spec has_small_caps(font()) -> boolean().
has_small_caps(Typeface) ->
    case Typeface of
        {font_with, _, _, Variants} ->
            gleam@list:any(Variants, fun is_small_caps/1);

        _ ->
            false
    end.

-file("src/lustre/stylish/internal/model.gleam", 2361).
?DOC(false).
-spec font_name(font()) -> binary().
font_name(Font) ->
    case Font of
        serif ->
            <<"serif"/utf8>>;

        sans_serif ->
            <<"sans-serif"/utf8>>;

        monospace ->
            <<"monospace"/utf8>>;

        {typeface, Name} ->
            <<<<"\""/utf8, Name/binary>>/binary, "\""/utf8>>;

        {import_font, Name@1, _} ->
            <<<<"\""/utf8, Name@1/binary>>/binary, "\""/utf8>>;

        {font_with, Name@2, _, _} ->
            <<<<"\""/utf8, Name@2/binary>>/binary, "\""/utf8>>
    end.

-file("src/lustre/stylish/internal/model.gleam", 3366).
?DOC(false).
-spec render_variant(variant()) -> binary().
render_variant(Variant) ->
    case Variant of
        {variant_active, Name} ->
            <<<<"\""/utf8, Name/binary>>/binary, "\""/utf8>>;

        {variant_off, Name@1} ->
            <<<<"\""/utf8, Name@1/binary>>/binary, "\" 0"/utf8>>;

        {variant_indexed, Name@2, Index} ->
            <<<<<<"\""/utf8, Name@2/binary>>/binary, "\" "/utf8>>/binary,
                (erlang:integer_to_binary(Index))/binary>>
    end.

-file("src/lustre/stylish/internal/model.gleam", 2373).
?DOC(false).
-spec render_variants(font()) -> gleam@option:option(binary()).
render_variants(Typeface) ->
    case Typeface of
        {font_with, _, _, Variants} ->
            {some,
                begin
                    _pipe = Variants,
                    _pipe@1 = gleam@list:map(_pipe, fun render_variant/1),
                    gleam@string:join(_pipe@1, <<", "/utf8>>)
                end};

        _ ->
            none
    end.

-file("src/lustre/stylish/internal/model.gleam", 2452).
?DOC(false).
-spec render_style_rule(
    option_record(),
    style(),
    gleam@option:option(pseudo_class())
) -> binary().
render_style_rule(Opts, Rule, Maybe_pseudo) ->
    case Rule of
        {style, Selector, Props} ->
            render_style(Opts, Maybe_pseudo, Selector, Props);

        {shadows, Name, Prop} ->
            render_style(
                Opts,
                Maybe_pseudo,
                <<"."/utf8, Name/binary>>,
                [{property, <<"box-shadow"/utf8>>, Prop}]
            );

        {transparency, Class, Transparency} ->
            Opacity = begin
                _pipe = (1.0 - Transparency),
                _pipe@1 = gleam@float:min(_pipe, 1.0),
                gleam@float:max(_pipe@1, +0.0)
            end,
            render_style(
                Opts,
                Maybe_pseudo,
                <<"."/utf8, Class/binary>>,
                [{property,
                        <<"opacity"/utf8>>,
                        gleam_stdlib:float_to_string(Opacity)}]
            );

        {font_size, Size} ->
            render_style(
                Opts,
                Maybe_pseudo,
                <<".font-size-"/utf8, (erlang:integer_to_binary(Size))/binary>>,
                [{property,
                        <<"font-size"/utf8>>,
                        <<(erlang:integer_to_binary(Size))/binary, "px"/utf8>>}]
            );

        {single, Class@1, Property, Value} ->
            render_style(
                Opts,
                Maybe_pseudo,
                <<"."/utf8, Class@1/binary>>,
                [{property, Property, Value}]
            );

        {colored, Class@2, Property@1, Color} ->
            render_style(
                Opts,
                Maybe_pseudo,
                <<"."/utf8, Class@2/binary>>,
                [{property, Property@1, format_color(Color)}]
            );

        {padding_style, Class@3, Top, Right, Bottom, Left} ->
            render_style(
                Opts,
                Maybe_pseudo,
                <<"."/utf8, Class@3/binary>>,
                [{property,
                        <<"padding"/utf8>>,
                        <<<<<<<<<<<<<<(gleam_stdlib:float_to_string(Top))/binary,
                                                    "px "/utf8>>/binary,
                                                (gleam_stdlib:float_to_string(
                                                    Right
                                                ))/binary>>/binary,
                                            "px "/utf8>>/binary,
                                        (gleam_stdlib:float_to_string(Bottom))/binary>>/binary,
                                    "px "/utf8>>/binary,
                                (gleam_stdlib:float_to_string(Left))/binary>>/binary,
                            "px"/utf8>>}]
            );

        {border_width, Class@4, Top@1, Right@1, Bottom@1, Left@1} ->
            render_style(
                Opts,
                Maybe_pseudo,
                <<"."/utf8, Class@4/binary>>,
                [{property,
                        <<"border-width"/utf8>>,
                        <<<<<<<<<<<<<<(erlang:integer_to_binary(Top@1))/binary,
                                                    "px "/utf8>>/binary,
                                                (erlang:integer_to_binary(
                                                    Right@1
                                                ))/binary>>/binary,
                                            "px "/utf8>>/binary,
                                        (erlang:integer_to_binary(Bottom@1))/binary>>/binary,
                                    "px "/utf8>>/binary,
                                (erlang:integer_to_binary(Left@1))/binary>>/binary,
                            "px"/utf8>>}]
            );

        {font_family, Name@1, Typefaces} ->
            Features = begin
                _pipe@2 = Typefaces,
                _pipe@3 = gleam@list:filter(
                    _pipe@2,
                    fun(T) -> case render_variants(T) of
                            {some, _} ->
                                true;

                            none ->
                                false
                        end end
                ),
                _pipe@4 = gleam@list:map(
                    _pipe@3,
                    fun(T@1) -> case render_variants(T@1) of
                            {some, V} ->
                                V;

                            none ->
                                <<""/utf8>>
                        end end
                ),
                gleam@string:join(_pipe@4, <<", "/utf8>>)
            end,
            Families = [{property,
                    <<"font-family"/utf8>>,
                    begin
                        _pipe@5 = Typefaces,
                        _pipe@6 = gleam@list:map(_pipe@5, fun font_name/1),
                        gleam@string:join(_pipe@6, <<", "/utf8>>)
                    end},
                {property, <<"font-feature-settings"/utf8>>, Features},
                {property,
                    <<"font-variant"/utf8>>,
                    case gleam@list:any(Typefaces, fun has_small_caps/1) of
                        true ->
                            <<"small-caps"/utf8>>;

                        false ->
                            <<"normal"/utf8>>
                    end}],
            render_style(
                Opts,
                Maybe_pseudo,
                <<"."/utf8, Name@1/binary>>,
                Families
            );

        {spacing_style, Classess, X, Y} ->
            Class@5 = <<"."/utf8, Classess/binary>>,
            Half_x = <<(gleam_stdlib:float_to_string(erlang:float(X) / 2.0))/binary,
                "px"/utf8>>,
            Half_y = <<(gleam_stdlib:float_to_string(erlang:float(Y) / 2.0))/binary,
                "px"/utf8>>,
            X_px = <<(erlang:integer_to_binary(X))/binary, "px"/utf8>>,
            Y_px = <<(erlang:integer_to_binary(Y))/binary, "px"/utf8>>,
            Row = <<"."/utf8, (<<"r"/utf8>>)/binary>>,
            Wrapped_row = <<<<"."/utf8, (<<"wrp"/utf8>>)/binary>>/binary,
                Row/binary>>,
            Column = <<"."/utf8, (<<"c"/utf8>>)/binary>>,
            Page = <<"."/utf8, (<<"pg"/utf8>>)/binary>>,
            Paragraph = <<"."/utf8, (<<"p"/utf8>>)/binary>>,
            Left@2 = <<"."/utf8, (<<"al"/utf8>>)/binary>>,
            Right@2 = <<"."/utf8, (<<"ar"/utf8>>)/binary>>,
            Any = <<"."/utf8, (<<"s"/utf8>>)/binary>>,
            _pipe@7 = [render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<<<<<<<Class@5/binary, Row/binary>>/binary, " > "/utf8>>/binary,
                                Any/binary>>/binary,
                            " + "/utf8>>/binary,
                        Any/binary>>,
                    [{property, <<"margin-left"/utf8>>, X_px}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<<<Class@5/binary, Wrapped_row/binary>>/binary,
                            " > "/utf8>>/binary,
                        Any/binary>>,
                    [{property,
                            <<"margin"/utf8>>,
                            <<<<Half_y/binary, " "/utf8>>/binary,
                                Half_x/binary>>}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<<<<<<<Class@5/binary, Column/binary>>/binary,
                                    " > "/utf8>>/binary,
                                Any/binary>>/binary,
                            " + "/utf8>>/binary,
                        Any/binary>>,
                    [{property, <<"margin-top"/utf8>>, Y_px}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<<<<<<<Class@5/binary, Page/binary>>/binary, " > "/utf8>>/binary,
                                Any/binary>>/binary,
                            " + "/utf8>>/binary,
                        Any/binary>>,
                    [{property, <<"margin-top"/utf8>>, Y_px}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<<<Class@5/binary, Page/binary>>/binary, " > "/utf8>>/binary,
                        Left@2/binary>>,
                    [{property, <<"margin-right"/utf8>>, X_px}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<<<Class@5/binary, Page/binary>>/binary, " > "/utf8>>/binary,
                        Right@2/binary>>,
                    [{property, <<"margin-left"/utf8>>, X_px}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<Class@5/binary, Paragraph/binary>>,
                    [{property,
                            <<"line-height"/utf8>>,
                            <<<<"calc(1em + "/utf8,
                                    (erlang:integer_to_binary(Y))/binary>>/binary,
                                "px)"/utf8>>}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<"textarea"/utf8, Any/binary>>/binary, Class@5/binary>>,
                    [{property,
                            <<"line-height"/utf8>>,
                            <<<<"calc(1em + "/utf8,
                                    (erlang:integer_to_binary(Y))/binary>>/binary,
                                "px)"/utf8>>},
                        {property,
                            <<"height"/utf8>>,
                            <<<<"calc(100% + "/utf8,
                                    (erlang:integer_to_binary(Y))/binary>>/binary,
                                "px)"/utf8>>}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<<<Class@5/binary, Paragraph/binary>>/binary,
                            " > "/utf8>>/binary,
                        Left@2/binary>>,
                    [{property, <<"margin-right"/utf8>>, X_px}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<<<Class@5/binary, Paragraph/binary>>/binary,
                            " > "/utf8>>/binary,
                        Right@2/binary>>,
                    [{property, <<"margin-left"/utf8>>, X_px}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<Class@5/binary, Paragraph/binary>>/binary,
                        "::after"/utf8>>,
                    [{property, <<"content"/utf8>>, <<"''"/utf8>>},
                        {property, <<"display"/utf8>>, <<"block"/utf8>>},
                        {property, <<"height"/utf8>>, <<"0"/utf8>>},
                        {property, <<"width"/utf8>>, <<"0"/utf8>>},
                        {property,
                            <<"margin-top"/utf8>>,
                            <<(erlang:integer_to_binary(-1 * (Y div 2)))/binary,
                                "px"/utf8>>}]
                ),
                render_style(
                    Opts,
                    Maybe_pseudo,
                    <<<<Class@5/binary, Paragraph/binary>>/binary,
                        "::before"/utf8>>,
                    [{property, <<"content"/utf8>>, <<"''"/utf8>>},
                        {property, <<"display"/utf8>>, <<"block"/utf8>>},
                        {property, <<"height"/utf8>>, <<"0"/utf8>>},
                        {property, <<"width"/utf8>>, <<"0"/utf8>>},
                        {property,
                            <<"margin-bottom"/utf8>>,
                            <<(erlang:integer_to_binary(-1 * (Y div 2)))/binary,
                                "px"/utf8>>}]
                )],
            gleam@string:join(_pipe@7, <<""/utf8>>);

        {grid_template_style, Spacing, Columns, Rows} ->
            Class@6 = <<<<<<<<<<<<<<".grid-rows-"/utf8,
                                        (gleam@string:join(
                                            gleam@list:map(
                                                Rows,
                                                fun length_class_name/1
                                            ),
                                            <<"-"/utf8>>
                                        ))/binary>>/binary,
                                    "-cols-"/utf8>>/binary,
                                (gleam@string:join(
                                    gleam@list:map(
                                        Columns,
                                        fun length_class_name/1
                                    ),
                                    <<"-"/utf8>>
                                ))/binary>>/binary,
                            "-space-x-"/utf8>>/binary,
                        (length_class_name(erlang:element(1, Spacing)))/binary>>/binary,
                    "-space-y-"/utf8>>/binary,
                (length_class_name(erlang:element(2, Spacing)))/binary>>,
            Y_spacing = to_grid_length(none, none, erlang:element(2, Spacing)),
            Ms_columns = <<<<"-ms-grid-columns: "/utf8,
                    (gleam@string:join(
                        gleam@list:map(
                            Columns,
                            fun(Len) -> to_grid_length(none, none, Len) end
                        ),
                        Y_spacing
                    ))/binary>>/binary,
                ";"/utf8>>,
            Ms_rows = <<<<"-ms-grid-rows: "/utf8,
                    (gleam@string:join(
                        gleam@list:map(
                            Rows,
                            fun(Len@1) -> to_grid_length(none, none, Len@1) end
                        ),
                        Y_spacing
                    ))/binary>>/binary,
                ";"/utf8>>,
            Base = <<<<<<<<Class@6/binary, "{"/utf8>>/binary,
                        Ms_columns/binary>>/binary,
                    Ms_rows/binary>>/binary,
                "}"/utf8>>,
            Modern_columns = <<<<"grid-template-columns: "/utf8,
                    (gleam@string:join(
                        gleam@list:map(
                            Columns,
                            fun(Len@2) -> to_grid_length(none, none, Len@2) end
                        ),
                        <<" "/utf8>>
                    ))/binary>>/binary,
                ";"/utf8>>,
            Modern_rows = <<<<"grid-template-rows: "/utf8,
                    (gleam@string:join(
                        gleam@list:map(
                            Rows,
                            fun(Len@3) -> to_grid_length(none, none, Len@3) end
                        ),
                        <<" "/utf8>>
                    ))/binary>>/binary,
                ";"/utf8>>,
            Gap_x = <<<<"grid-column-gap:"/utf8,
                    (to_grid_length(none, none, erlang:element(1, Spacing)))/binary>>/binary,
                ";"/utf8>>,
            Gap_y = <<<<"grid-row-gap:"/utf8,
                    (to_grid_length(none, none, erlang:element(2, Spacing)))/binary>>/binary,
                ";"/utf8>>,
            Modern_grid = <<<<<<<<<<<<Class@6/binary, "{"/utf8>>/binary,
                                Modern_columns/binary>>/binary,
                            Modern_rows/binary>>/binary,
                        Gap_x/binary>>/binary,
                    Gap_y/binary>>/binary,
                "}"/utf8>>,
            Supports = <<<<"@supports (display:grid) {"/utf8,
                    Modern_grid/binary>>/binary,
                "}"/utf8>>,
            <<<<<<Base/binary, "\n"/utf8>>/binary, Supports/binary>>/binary,
                "\n"/utf8>>;

        {grid_position, Row@1, Col, Width, Height} ->
            Class@7 = <<<<<<<<<<<<<<".grid-pos-"/utf8,
                                        (erlang:integer_to_binary(Row@1))/binary>>/binary,
                                    "-"/utf8>>/binary,
                                (erlang:integer_to_binary(Col))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(Width))/binary>>/binary,
                    "-"/utf8>>/binary,
                (erlang:integer_to_binary(Height))/binary>>,
            Ms_position = gleam@string:join(
                [<<<<"-ms-grid-row: "/utf8,
                            (erlang:integer_to_binary(Row@1))/binary>>/binary,
                        ";"/utf8>>,
                    <<<<"-ms-grid-row-span: "/utf8,
                            (erlang:integer_to_binary(Height))/binary>>/binary,
                        ";"/utf8>>,
                    <<<<"-ms-grid-column: "/utf8,
                            (erlang:integer_to_binary(Col))/binary>>/binary,
                        ";"/utf8>>,
                    <<<<"-ms-grid-column-span: "/utf8,
                            (erlang:integer_to_binary(Width))/binary>>/binary,
                        ";"/utf8>>],
                <<" "/utf8>>
            ),
            Base@1 = <<<<<<Class@7/binary, "{"/utf8>>/binary,
                    Ms_position/binary>>/binary,
                "}"/utf8>>,
            Modern_position = gleam@string:join(
                [<<<<<<<<"grid-row: "/utf8,
                                    (erlang:integer_to_binary(Row@1))/binary>>/binary,
                                " / "/utf8>>/binary,
                            (erlang:integer_to_binary(Row@1 + Height))/binary>>/binary,
                        ";"/utf8>>,
                    <<<<<<<<"grid-column: "/utf8,
                                    (erlang:integer_to_binary(Col))/binary>>/binary,
                                " / "/utf8>>/binary,
                            (erlang:integer_to_binary(Col + Width))/binary>>/binary,
                        ";"/utf8>>],
                <<" "/utf8>>
            ),
            Modern_grid@1 = <<<<<<Class@7/binary, "{"/utf8>>/binary,
                    Modern_position/binary>>/binary,
                "}"/utf8>>,
            Supports@1 = <<<<"@supports (display:grid) {"/utf8,
                    Modern_grid@1/binary>>/binary,
                "}"/utf8>>,
            <<<<<<Base@1/binary, "\n"/utf8>>/binary, Supports@1/binary>>/binary,
                "\n"/utf8>>;

        {transform, Transformation} ->
            case {transform_class(Transformation),
                transform_value(Transformation)} of
                {{some, Class@8}, {some, Value@1}} ->
                    render_style(
                        Opts,
                        Maybe_pseudo,
                        <<"."/utf8, Class@8/binary>>,
                        [{property, <<"transform"/utf8>>, Value@1}]
                    );

                {_, _} ->
                    <<""/utf8>>
            end;

        {pseudo_selector, Pseudo_class, Styles} ->
            gleam@list:fold(
                Styles,
                <<""/utf8>>,
                fun(Acc, Nested_style) ->
                    <<Acc/binary,
                        (render_style_rule(
                            Opts,
                            Nested_style,
                            {some, Pseudo_class}
                        ))/binary>>
                end
            )
    end.

-file("src/lustre/stylish/internal/model.gleam", 2071).
?DOC(false).
-spec to_stylesheet_string(option_record(), list(style())) -> binary().
to_stylesheet_string(Opts, Stylesheet) ->
    Result = gleam@list:fold(
        Stylesheet,
        {[], []},
        fun(Acc, Style_val) ->
            {Top_level, Rules} = Acc,
            New_rule = render_style_rule(Opts, Style_val, none),
            New_rules = lists:append(Rules, [New_rule]),
            case top_level_value(Style_val) of
                none ->
                    {Top_level, New_rules};

                {some, Font_data} ->
                    {[Font_data | Top_level], New_rules}
            end
        end
    ),
    case Result of
        {Top_level@1, Rules@1} ->
            <<(render_top_level_values(Top_level@1))/binary,
                (gleam@string:join(Rules@1, <<""/utf8>>))/binary>>
    end.

-file("src/lustre/stylish/internal/model.gleam", 1996).
?DOC(false).
-spec reduce_styles({gleam@set:set(binary()), list(style())}, style()) -> {gleam@set:set(binary()),
    list(style())}.
reduce_styles(Acc, Style) ->
    {Cache, Existing} = Acc,
    Style_name = get_style_name(Style),
    case gleam@set:contains(Cache, Style_name) of
        true ->
            Acc;

        false ->
            {gleam@set:insert(Cache, Style_name), [Style | Existing]}
    end.

-file("src/lustre/stylish/internal/model.gleam", 3384).
?DOC(false).
-spec format_box_shadow(shadow()) -> binary().
format_box_shadow(Shadow) ->
    {shadow, Color, Offset, Blur, Size} = Shadow,
    {X, Y} = Offset,
    <<<<<<<<<<<<<<<<(erlang:integer_to_binary(X))/binary, "px "/utf8>>/binary,
                                (erlang:integer_to_binary(Y))/binary>>/binary,
                            "px "/utf8>>/binary,
                        (erlang:integer_to_binary(Blur))/binary>>/binary,
                    "px "/utf8>>/binary,
                (erlang:integer_to_binary(Size))/binary>>/binary,
            "px "/utf8>>/binary,
        (format_color(Color))/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 2010).
?DOC(false).
-spec render_focus_style(focus_style()) -> list(style()).
render_focus_style(Focus) ->
    Focused_within_selector = <<(lustre@stylish@internal@style:dot(
            <<"focus-within"/utf8>>
        ))/binary,
        ":focus-within"/utf8>>,
    Any_selector = lustre@stylish@internal@style:dot(<<"s"/utf8>>),
    Border_prop = case erlang:element(2, Focus) of
        {some, Color} ->
            [{property, <<"border-color"/utf8>>, format_color(Color)}];

        none ->
            []
    end,
    Bg_prop = case erlang:element(4, Focus) of
        {some, Color@1} ->
            [{property, <<"background-color"/utf8>>, format_color(Color@1)}];

        none ->
            []
    end,
    Shadow_prop = case erlang:element(3, Focus) of
        {some, Shadow} ->
            [{property, <<"box-shadow"/utf8>>, format_box_shadow(Shadow)}];

        none ->
            []
    end,
    Focus_props = lists:append(
        [Border_prop,
            Bg_prop,
            Shadow_prop,
            [{property, <<"outline"/utf8>>, <<"none"/utf8>>}]]
    ),
    Focusable_selector = <<<<<<<<<<<<Any_selector/binary,
                            ":focus .focusable, "/utf8>>/binary,
                        Any_selector/binary>>/binary,
                    ".focusable:focus, "/utf8>>/binary,
                ".ui-slide-bar:focus + "/utf8>>/binary,
            Any_selector/binary>>/binary,
        " .focusable-thumb"/utf8>>,
    [{style, Focused_within_selector, Focus_props},
        {style, Focusable_selector, Focus_props}].

-file("src/lustre/stylish/internal/model.gleam", 1606).
?DOC(false).
-spec add_keyed_children(
    binary(),
    list({binary(), lustre@vdom@vnode:element(CXE)}),
    nearby_children(CXE)
) -> list({binary(), lustre@vdom@vnode:element(CXE)}).
add_keyed_children(Key, Existing, Nearby_children) ->
    case Nearby_children of
        no_nearby_children ->
            Existing;

        {children_behind, Behind} ->
            lists:append(
                gleam@list:map(Behind, fun(X) -> {Key, X} end),
                Existing
            );

        {children_in_front, In_front} ->
            lists:append(
                Existing,
                gleam@list:map(In_front, fun(X@1) -> {Key, X@1} end)
            );

        {children_behind_and_in_front, Behind@1, In_front@1} ->
            _pipe = lists:append(
                gleam@list:map(Behind@1, fun(X@2) -> {Key, X@2} end),
                Existing
            ),
            lists:append(
                _pipe,
                gleam@list:map(In_front@1, fun(X@3) -> {Key, X@3} end)
            )
    end.

-file("src/lustre/stylish/internal/model.gleam", 2902).
?DOC(false).
-spec page_class() -> binary().
page_class() ->
    <<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary, (<<"pg"/utf8>>)/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 2897).
?DOC(false).
-spec paragraph_class() -> binary().
paragraph_class() ->
    <<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary, (<<"p"/utf8>>)/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 2892).
?DOC(false).
-spec grid_class() -> binary().
grid_class() ->
    <<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary, (<<"g"/utf8>>)/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 2887).
?DOC(false).
-spec single_class() -> binary().
single_class() ->
    <<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary, (<<"e"/utf8>>)/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 2882).
?DOC(false).
-spec column_class() -> binary().
column_class() ->
    <<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary, (<<"c"/utf8>>)/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 2877).
?DOC(false).
-spec row_class() -> binary().
row_class() ->
    <<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary, (<<"r"/utf8>>)/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 2912).
?DOC(false).
-spec context_classes(layout_context()) -> binary().
context_classes(Context) ->
    case Context of
        as_row ->
            row_class();

        as_column ->
            column_class();

        as_el ->
            single_class();

        as_grid ->
            grid_class();

        as_paragraph ->
            paragraph_class();

        as_text_column ->
            page_class()
    end.

-file("src/lustre/stylish/internal/model.gleam", 2822).
?DOC(false).
-spec static_root(option_record()) -> lustre@vdom@vnode:element(any()).
static_root(Opts) ->
    case erlang:element(4, Opts) of
        layout ->
            lustre@element:element(
                <<"div"/utf8>>,
                [],
                [lustre@element:element(
                        <<"style"/utf8>>,
                        [],
                        [lustre@element:text(
                                lustre@stylish@internal@style:rules()
                            )]
                    )]
            );

        no_static_style_sheet ->
            lustre@element:text(<<""/utf8>>);

        with_virtual_css ->
            lustre@element:element(
                <<"elm-ui-static-rules"/utf8>>,
                [],
                [lustre@element:text(lustre@stylish@internal@style:rules())]
            )
    end.

-file("src/lustre/stylish/internal/model.gleam", 2055).
?DOC(false).
-spec to_stylesheet(option_record(), list(style())) -> lustre@vdom@vnode:element(any()).
to_stylesheet(Opts, Styles) ->
    Css = to_stylesheet_string(Opts, Styles),
    case erlang:element(4, Opts) of
        layout ->
            lustre@element:element(
                <<"div"/utf8>>,
                [],
                [lustre@element:element(
                        <<"style"/utf8>>,
                        [],
                        [lustre@element:text(Css)]
                    )]
            );

        no_static_style_sheet ->
            lustre@element:element(
                <<"div"/utf8>>,
                [],
                [lustre@element:element(
                        <<"style"/utf8>>,
                        [],
                        [lustre@element:text(Css)]
                    )]
            );

        with_virtual_css ->
            lustre@element:element(
                <<"style"/utf8>>,
                [],
                [lustre@element:text(Css)]
            )
    end.

-file("src/lustre/stylish/internal/model.gleam", 1947).
?DOC(false).
-spec embed_with(
    boolean(),
    option_record(),
    list(style()),
    list(lustre@vdom@vnode:element(CXW))
) -> list(lustre@vdom@vnode:element(CXW)).
embed_with(Static, Opts, Styles, Children) ->
    Dynamic_stylesheet = begin
        {_, Reduced_styles} = gleam@list:fold(
            Styles,
            {gleam@set:new(), render_focus_style(erlang:element(3, Opts))},
            fun reduce_styles/2
        ),
        to_stylesheet(Opts, Reduced_styles)
    end,
    case Static of
        true ->
            [static_root(Opts), Dynamic_stylesheet | Children];

        false ->
            [Dynamic_stylesheet | Children]
    end.

-file("src/lustre/stylish/internal/model.gleam", 1969).
?DOC(false).
-spec embed_keyed(
    boolean(),
    option_record(),
    list(style()),
    list({binary(), lustre@vdom@vnode:element(CYC)})
) -> list({binary(), lustre@vdom@vnode:element(CYC)}).
embed_keyed(Static, Opts, Styles, Children) ->
    Dynamic_stylesheet = begin
        {_, Reduced_styles} = gleam@list:fold(
            Styles,
            {gleam@set:new(), render_focus_style(erlang:element(3, Opts))},
            fun reduce_styles/2
        ),
        to_stylesheet(Opts, Reduced_styles)
    end,
    case Static of
        true ->
            [{<<"static-stylesheet"/utf8>>, static_root(Opts)},
                {<<"dynamic-stylesheet"/utf8>>, Dynamic_stylesheet} |
                Children];

        false ->
            [{<<"dynamic-stylesheet"/utf8>>, Dynamic_stylesheet} | Children]
    end.

-file("src/lustre/stylish/internal/model.gleam", 1764).
?DOC(false).
-spec finalize_node(
    integer(),
    node_name(),
    list(lustre@vdom@vattr:attribute(CXP)),
    children(lustre@vdom@vnode:element(CXP)),
    embed_style()
) -> fun((layout_context()) -> lustre@vdom@vnode:element(CXP)).
finalize_node(Has, Node, Attributes, Children, Embed_mode) ->
    fun(Parent_context) ->
        Create_node = fun(Node_name, Attrs) -> case Children of
                {keyed, Keyed} ->
                    Keyed_html = case Embed_mode of
                        no_style_sheet ->
                            Keyed;

                        {only_dynamic, Opts, Styles} ->
                            embed_keyed(false, Opts, Styles, Keyed);

                        {static_root_and_dynamic, Opts@1, Styles@1} ->
                            embed_keyed(true, Opts@1, Styles@1, Keyed)
                    end,
                    Children_list = gleam@list:map(
                        Keyed_html,
                        fun(Pair) -> erlang:element(2, Pair) end
                    ),
                    lustre@element:element(Node_name, Attrs, Children_list);

                {unkeyed, Unkeyed} ->
                    case Node_name of
                        <<"div"/utf8>> ->
                            lustre@element:element(
                                <<"div"/utf8>>,
                                Attrs,
                                case Embed_mode of
                                    no_style_sheet ->
                                        Unkeyed;

                                    {only_dynamic, Opts@2, Styles@2} ->
                                        embed_with(
                                            false,
                                            Opts@2,
                                            Styles@2,
                                            Unkeyed
                                        );

                                    {static_root_and_dynamic, Opts@3, Styles@3} ->
                                        embed_with(
                                            true,
                                            Opts@3,
                                            Styles@3,
                                            Unkeyed
                                        )
                                end
                            );

                        <<"p"/utf8>> ->
                            lustre@element:element(
                                <<"p"/utf8>>,
                                Attrs,
                                case Embed_mode of
                                    no_style_sheet ->
                                        Unkeyed;

                                    {only_dynamic, Opts@4, Styles@4} ->
                                        embed_with(
                                            false,
                                            Opts@4,
                                            Styles@4,
                                            Unkeyed
                                        );

                                    {static_root_and_dynamic, Opts@5, Styles@5} ->
                                        embed_with(
                                            true,
                                            Opts@5,
                                            Styles@5,
                                            Unkeyed
                                        )
                                end
                            );

                        _ ->
                            lustre@element:element(
                                Node_name,
                                Attrs,
                                case Embed_mode of
                                    no_style_sheet ->
                                        Unkeyed;

                                    {only_dynamic, Opts@6, Styles@6} ->
                                        embed_with(
                                            false,
                                            Opts@6,
                                            Styles@6,
                                            Unkeyed
                                        );

                                    {static_root_and_dynamic, Opts@7, Styles@7} ->
                                        embed_with(
                                            true,
                                            Opts@7,
                                            Styles@7,
                                            Unkeyed
                                        )
                                end
                            )
                    end
            end end,
        Html = case Node of
            generic ->
                Create_node(<<"div"/utf8>>, Attributes);

            {node_name, Node_name@1} ->
                Create_node(Node_name@1, Attributes);

            {embedded, Node_name@2, Internal} ->
                lustre@element:element(
                    Node_name@2,
                    Attributes,
                    [Create_node(
                            Internal,
                            [lustre@attribute:class(
                                    <<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary,
                                        (<<"e"/utf8>>)/binary>>
                                )]
                        )]
                )
        end,
        case Parent_context of
            as_row ->
                Has_width_fill = lustre@stylish@internal@flag:present(
                    549755813888,
                    Has
                )
                andalso not lustre@stylish@internal@flag:present(
                    17592186044416,
                    Has
                ),
                case Has_width_fill of
                    true ->
                        Html;

                    false ->
                        case lustre@stylish@internal@flag:present(
                            1099511627776,
                            Has
                        ) of
                            true ->
                                lustre@element:element(
                                    <<"u"/utf8>>,
                                    [lustre@attribute:class(
                                            gleam@string:join(
                                                [<<"s"/utf8>>,
                                                    <<"e"/utf8>>,
                                                    <<"ctr"/utf8>>,
                                                    <<"ccy"/utf8>>,
                                                    <<"acr"/utf8>>],
                                                <<" "/utf8>>
                                            )
                                        )],
                                    [Html]
                                );

                            false ->
                                case lustre@stylish@internal@flag:present(
                                    4398046511104,
                                    Has
                                ) of
                                    true ->
                                        lustre@element:element(
                                            <<"s"/utf8>>,
                                            [lustre@attribute:class(
                                                    gleam@string:join(
                                                        [<<"s"/utf8>>,
                                                            <<"e"/utf8>>,
                                                            <<"ctr"/utf8>>,
                                                            <<"ccy"/utf8>>,
                                                            <<"accx"/utf8>>],
                                                        <<" "/utf8>>
                                                    )
                                                )],
                                            [Html]
                                        );

                                    false ->
                                        Html
                                end
                        end
                end;

            as_column ->
                Has_height_fill = lustre@stylish@internal@flag:present(
                    137438953472,
                    Has
                )
                andalso not lustre@stylish@internal@flag:present(
                    35184372088832,
                    Has
                ),
                case Has_height_fill of
                    true ->
                        Html;

                    false ->
                        case lustre@stylish@internal@flag:present(
                            8796093022208,
                            Has
                        ) of
                            true ->
                                lustre@element:element(
                                    <<"s"/utf8>>,
                                    [lustre@attribute:class(
                                            gleam@string:join(
                                                [<<"s"/utf8>>,
                                                    <<"e"/utf8>>,
                                                    <<"ctr"/utf8>>,
                                                    <<"accy"/utf8>>],
                                                <<" "/utf8>>
                                            )
                                        )],
                                    [Html]
                                );

                            false ->
                                case lustre@stylish@internal@flag:present(
                                    2199023255552,
                                    Has
                                ) of
                                    true ->
                                        lustre@element:element(
                                            <<"u"/utf8>>,
                                            [lustre@attribute:class(
                                                    gleam@string:join(
                                                        [<<"s"/utf8>>,
                                                            <<"e"/utf8>>,
                                                            <<"ctr"/utf8>>,
                                                            <<"acb"/utf8>>],
                                                        <<" "/utf8>>
                                                    )
                                                )],
                                            [Html]
                                        );

                                    false ->
                                        Html
                                end
                        end
                end;

            _ ->
                Html
        end
    end.

-file("src/lustre/stylish/internal/model.gleam", 1577).
?DOC(false).
-spec text_element_fill(binary()) -> lustre@vdom@vnode:element(any()).
text_element_fill(Str) ->
    Text_element_fill_classes = <<<<<<<<<<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary,
                        (<<"t"/utf8>>)/binary>>/binary,
                    " "/utf8>>/binary,
                (<<"wf"/utf8>>)/binary>>/binary,
            " "/utf8>>/binary,
        (<<"hf"/utf8>>)/binary>>,
    lustre@element:element(
        <<"div"/utf8>>,
        [lustre@attribute:class(Text_element_fill_classes)],
        [lustre@element:text(Str)]
    ).

-file("src/lustre/stylish/internal/model.gleam", 1624).
?DOC(false).
-spec create_element(layout_context(), children(element(CXK)), gathered(CXK)) -> element(CXK).
create_element(Context, Children, Rendered) ->
    Gather = fun(Acc, Child) ->
        {Htmls, Existing_styles} = Acc,
        case Child of
            {unstyled, Html} ->
                {[Html(Context) | Htmls], Existing_styles};

            {styled, Styled_styles, Html@1} ->
                New_styles = case gleam@list:is_empty(Existing_styles) of
                    true ->
                        Styled_styles;

                    false ->
                        lists:append(Styled_styles, Existing_styles)
                end,
                {[Html@1(no_style_sheet, Context) | Htmls], New_styles};

            {text, Str} ->
                Text_elem = case Context of
                    as_el ->
                        text_element_fill(Str);

                    _ ->
                        text_element(Str)
                end,
                {[Text_elem | Htmls], Existing_styles};

            empty ->
                {Htmls, Existing_styles}
        end
    end,
    Gather_keyed = fun(Acc@1, Keyed_child) ->
        {Key, Child@1} = Keyed_child,
        {Htmls@1, Existing_styles@1} = Acc@1,
        case Child@1 of
            {unstyled, Html@2} ->
                {[{Key, Html@2(Context)} | Htmls@1], Existing_styles@1};

            {styled, Styled_styles@1, Html@3} ->
                New_styles@1 = case gleam@list:is_empty(Existing_styles@1) of
                    true ->
                        Styled_styles@1;

                    false ->
                        lists:append(Styled_styles@1, Existing_styles@1)
                end,
                {[{Key, Html@3(no_style_sheet, Context)} | Htmls@1],
                    New_styles@1};

            {text, Str@1} ->
                Text_elem@1 = case Context of
                    as_el ->
                        text_element_fill(Str@1);

                    _ ->
                        text_element(Str@1)
                end,
                {[{Key, Text_elem@1} | Htmls@1], Existing_styles@1};

            empty ->
                {Htmls@1, Existing_styles@1}
        end
    end,
    case Children of
        {keyed, Keyed_children} ->
            {Keyed, Styles} = gleam@list:fold_right(
                Keyed_children,
                {[], []},
                Gather_keyed
            ),
            New_styles@2 = case gleam@list:is_empty(Styles) of
                true ->
                    erlang:element(4, Rendered);

                false ->
                    lists:append(erlang:element(4, Rendered), Styles)
            end,
            case New_styles@2 of
                [] ->
                    {unstyled,
                        finalize_node(
                            erlang:element(6, Rendered),
                            erlang:element(2, Rendered),
                            erlang:element(3, Rendered),
                            {keyed,
                                add_keyed_children(
                                    <<"nearby-element-pls"/utf8>>,
                                    Keyed,
                                    erlang:element(5, Rendered)
                                )},
                            no_style_sheet
                        )};

                All_styles ->
                    {styled,
                        All_styles,
                        fun(Embed_style, Layout_ctx) ->
                            (finalize_node(
                                erlang:element(6, Rendered),
                                erlang:element(2, Rendered),
                                erlang:element(3, Rendered),
                                {keyed,
                                    add_keyed_children(
                                        <<"nearby-element-pls"/utf8>>,
                                        Keyed,
                                        erlang:element(5, Rendered)
                                    )},
                                Embed_style
                            ))(Layout_ctx)
                        end}
            end;

        {unkeyed, Unkeyed_children} ->
            {Unkeyed, Styles@1} = gleam@list:fold_right(
                Unkeyed_children,
                {[], []},
                Gather
            ),
            New_styles@3 = case gleam@list:is_empty(Styles@1) of
                true ->
                    erlang:element(4, Rendered);

                false ->
                    lists:append(erlang:element(4, Rendered), Styles@1)
            end,
            case New_styles@3 of
                [] ->
                    {unstyled,
                        finalize_node(
                            erlang:element(6, Rendered),
                            erlang:element(2, Rendered),
                            erlang:element(3, Rendered),
                            {unkeyed,
                                add_children(
                                    Unkeyed,
                                    erlang:element(5, Rendered)
                                )},
                            no_style_sheet
                        )};

                All_styles@1 ->
                    {styled,
                        All_styles@1,
                        fun(Embed_style@1, Layout_ctx@1) ->
                            (finalize_node(
                                erlang:element(6, Rendered),
                                erlang:element(2, Rendered),
                                erlang:element(3, Rendered),
                                {unkeyed,
                                    add_children(
                                        Unkeyed,
                                        erlang:element(5, Rendered)
                                    )},
                                Embed_style@1
                            ))(Layout_ctx@1)
                        end}
            end
    end.

-file("src/lustre/stylish/internal/model.gleam", 2999).
?DOC(false).
-spec element(
    layout_context(),
    node_name(),
    list(attribute(any(), CZP)),
    children(element(CZP))
) -> element(CZP).
element(Context, Node, Attributes, Children) ->
    Reversed_attrs = lists:reverse(Attributes),
    Gathered = gather_attr_recursive(
        context_classes(Context),
        Node,
        0,
        untransformed,
        [],
        [],
        no_nearby_children,
        Reversed_attrs
    ),
    create_element(Context, Children, Gathered).

-file("src/lustre/stylish/internal/model.gleam", 1562).
?DOC(false).
-spec text_element(binary()) -> lustre@vdom@vnode:element(any()).
text_element(Str) ->
    Text_element_classes = <<<<<<<<<<<<(<<"s"/utf8>>)/binary, " "/utf8>>/binary,
                        (<<"t"/utf8>>)/binary>>/binary,
                    " "/utf8>>/binary,
                (<<"wc"/utf8>>)/binary>>/binary,
            " "/utf8>>/binary,
        (<<"hc"/utf8>>)/binary>>,
    lustre@element:element(
        <<"div"/utf8>>,
        [lustre@attribute:class(Text_element_classes)],
        [lustre@element:text(Str)]
    ).

-file("src/lustre/stylish/internal/model.gleam", 1538).
?DOC(false).
-spec nearby_element(location(), element(CWR)) -> lustre@vdom@vnode:element(CWR).
nearby_element(Location, Elem) ->
    Class_name = case Location of
        above ->
            gleam@string:join(
                [<<"nb"/utf8>>, <<"e"/utf8>>, <<"a"/utf8>>],
                <<" "/utf8>>
            );

        below ->
            gleam@string:join(
                [<<"nb"/utf8>>, <<"e"/utf8>>, <<"b"/utf8>>],
                <<" "/utf8>>
            );

        on_right ->
            gleam@string:join(
                [<<"nb"/utf8>>, <<"e"/utf8>>, <<"or"/utf8>>],
                <<" "/utf8>>
            );

        on_left ->
            gleam@string:join(
                [<<"nb"/utf8>>, <<"e"/utf8>>, <<"ol"/utf8>>],
                <<" "/utf8>>
            );

        in_front ->
            gleam@string:join(
                [<<"nb"/utf8>>, <<"e"/utf8>>, <<"fr"/utf8>>],
                <<" "/utf8>>
            );

        behind ->
            gleam@string:join(
                [<<"nb"/utf8>>, <<"e"/utf8>>, <<"bh"/utf8>>],
                <<" "/utf8>>
            )
    end,
    lustre@element:element(
        <<"div"/utf8>>,
        [lustre@attribute:class(Class_name)],
        [case Elem of
                empty ->
                    lustre@element:text(<<""/utf8>>);

                {text, Str} ->
                    text_element(Str);

                {unstyled, Html} ->
                    Html(as_el);

                {styled, _, Html@1} ->
                    Html@1(no_style_sheet, as_el)
            end]
    ).

-file("src/lustre/stylish/internal/model.gleam", 1494).
?DOC(false).
-spec add_nearby_element(location(), element(CWN), nearby_children(CWN)) -> nearby_children(CWN).
add_nearby_element(Location, Elem, Existing) ->
    Nearby = nearby_element(Location, Elem),
    case Existing of
        no_nearby_children ->
            case Location of
                behind ->
                    {children_behind, [Nearby]};

                _ ->
                    {children_in_front, [Nearby]}
            end;

        {children_behind, Existing_behind} ->
            case Location of
                behind ->
                    {children_behind, [Nearby | Existing_behind]};

                _ ->
                    {children_behind_and_in_front, Existing_behind, [Nearby]}
            end;

        {children_in_front, Existing_in_front} ->
            case Location of
                behind ->
                    {children_behind_and_in_front, [Nearby], Existing_in_front};

                _ ->
                    {children_in_front, [Nearby | Existing_in_front]}
            end;

        {children_behind_and_in_front, Existing_behind@1, Existing_in_front@1} ->
            case Location of
                behind ->
                    {children_behind_and_in_front,
                        [Nearby | Existing_behind@1],
                        Existing_in_front@1};

                _ ->
                    {children_behind_and_in_front,
                        Existing_behind@1,
                        [Nearby | Existing_in_front@1]}
            end
    end.

-file("src/lustre/stylish/internal/model.gleam", 901).
?DOC(false).
-spec gather_attr_recursive(
    binary(),
    node_name(),
    integer(),
    transformation(),
    list(style()),
    list(lustre@vdom@vattr:attribute(CWE)),
    nearby_children(CWE),
    list(attribute(any(), CWE))
) -> gathered(CWE).
gather_attr_recursive(
    Classes,
    Node,
    Has,
    Transform,
    Styles,
    Attrs,
    Children,
    Element_attrs
) ->
    case Element_attrs of
        [] ->
            case transform_class(Transform) of
                none ->
                    {gathered,
                        Node,
                        [lustre@attribute:class(Classes) | Attrs],
                        Styles,
                        Children,
                        Has};

                {some, Class} ->
                    {gathered,
                        Node,
                        [lustre@attribute:class(
                                <<<<Classes/binary, " "/utf8>>/binary,
                                    Class/binary>>
                            ) |
                            Attrs],
                        [{transform, Transform} | Styles],
                        Children,
                        Has}
            end;

        [Attr | Remaining] ->
            case Attr of
                no_attribute ->
                    gather_attr_recursive(
                        Classes,
                        Node,
                        Has,
                        Transform,
                        Styles,
                        Attrs,
                        Children,
                        Remaining
                    );

                {class, Flag_val, Exact_class_name} ->
                    case lustre@stylish@internal@flag:present(Flag_val, Has) of
                        true ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        false ->
                            gather_attr_recursive(
                                <<<<Exact_class_name/binary, " "/utf8>>/binary,
                                    Classes/binary>>,
                                Node,
                                lustre@stylish@internal@flag:add(Flag_val, Has),
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            )
                    end;

                {attr, Actual_attribute} ->
                    gather_attr_recursive(
                        Classes,
                        Node,
                        Has,
                        Transform,
                        Styles,
                        [Actual_attribute | Attrs],
                        Children,
                        Remaining
                    );

                {style_class, Flag_val@1, Style_val} ->
                    case lustre@stylish@internal@flag:present(Flag_val@1, Has) of
                        true ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        false ->
                            case skippable(Flag_val@1, Style_val) of
                                true ->
                                    gather_attr_recursive(
                                        <<<<(get_style_name(Style_val))/binary,
                                                " "/utf8>>/binary,
                                            Classes/binary>>,
                                        Node,
                                        lustre@stylish@internal@flag:add(
                                            Flag_val@1,
                                            Has
                                        ),
                                        Transform,
                                        Styles,
                                        Attrs,
                                        Children,
                                        Remaining
                                    );

                                false ->
                                    gather_attr_recursive(
                                        <<<<(get_style_name(Style_val))/binary,
                                                " "/utf8>>/binary,
                                            Classes/binary>>,
                                        Node,
                                        lustre@stylish@internal@flag:add(
                                            Flag_val@1,
                                            Has
                                        ),
                                        Transform,
                                        [Style_val | Styles],
                                        Attrs,
                                        Children,
                                        Remaining
                                    )
                            end
                    end;

                {transform_component, Flag_val@2, Component} ->
                    gather_attr_recursive(
                        Classes,
                        Node,
                        lustre@stylish@internal@flag:add(Flag_val@2, Has),
                        compose_transformation(Transform, Component),
                        Styles,
                        Attrs,
                        Children,
                        Remaining
                    );

                {width, Width} ->
                    case lustre@stylish@internal@flag:present(64, Has) of
                        true ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        false ->
                            case Width of
                                {px, Px} ->
                                    gather_attr_recursive(
                                        <<<<<<<<(<<"we"/utf8>>)/binary,
                                                        " width-px-"/utf8>>/binary,
                                                    (erlang:integer_to_binary(
                                                        Px
                                                    ))/binary>>/binary,
                                                " "/utf8>>/binary,
                                            Classes/binary>>,
                                        Node,
                                        lustre@stylish@internal@flag:add(
                                            64,
                                            Has
                                        ),
                                        Transform,
                                        [{single,
                                                <<"width-px-"/utf8,
                                                    (erlang:integer_to_binary(
                                                        Px
                                                    ))/binary>>,
                                                <<"width"/utf8>>,
                                                <<(erlang:integer_to_binary(Px))/binary,
                                                    "px"/utf8>>} |
                                            Styles],
                                        Attrs,
                                        Children,
                                        Remaining
                                    );

                                content ->
                                    gather_attr_recursive(
                                        <<<<Classes/binary, " "/utf8>>/binary,
                                            (<<"wc"/utf8>>)/binary>>,
                                        Node,
                                        lustre@stylish@internal@flag:add(
                                            274877906944,
                                            lustre@stylish@internal@flag:add(
                                                64,
                                                Has
                                            )
                                        ),
                                        Transform,
                                        Styles,
                                        Attrs,
                                        Children,
                                        Remaining
                                    );

                                {fill, Portion} ->
                                    case Portion =:= 1 of
                                        true ->
                                            gather_attr_recursive(
                                                <<<<Classes/binary, " "/utf8>>/binary,
                                                    (<<"wf"/utf8>>)/binary>>,
                                                Node,
                                                lustre@stylish@internal@flag:add(
                                                    549755813888,
                                                    lustre@stylish@internal@flag:add(
                                                        64,
                                                        Has
                                                    )
                                                ),
                                                Transform,
                                                Styles,
                                                Attrs,
                                                Children,
                                                Remaining
                                            );

                                        false ->
                                            gather_attr_recursive(
                                                <<<<<<<<Classes/binary,
                                                                " "/utf8>>/binary,
                                                            (<<"wfp"/utf8>>)/binary>>/binary,
                                                        " width-fill-"/utf8>>/binary,
                                                    (erlang:integer_to_binary(
                                                        Portion
                                                    ))/binary>>,
                                                Node,
                                                lustre@stylish@internal@flag:add(
                                                    549755813888,
                                                    lustre@stylish@internal@flag:add(
                                                        64,
                                                        Has
                                                    )
                                                ),
                                                Transform,
                                                [{single,
                                                        <<<<<<<<(<<"s"/utf8>>)/binary,
                                                                        "."/utf8>>/binary,
                                                                    (<<"r"/utf8>>)/binary>>/binary,
                                                                " > "/utf8>>/binary,
                                                            (lustre@stylish@internal@style:dot(
                                                                <<"width-fill-"/utf8,
                                                                    (erlang:integer_to_binary(
                                                                        Portion
                                                                    ))/binary>>
                                                            ))/binary>>,
                                                        <<"flex-grow"/utf8>>,
                                                        erlang:integer_to_binary(
                                                            Portion * 100000
                                                        )} |
                                                    Styles],
                                                Attrs,
                                                Children,
                                                Remaining
                                            )
                                    end;

                                _ ->
                                    {Add_to_flags, New_class, New_styles} = render_width(
                                        Width
                                    ),
                                    gather_attr_recursive(
                                        <<<<Classes/binary, " "/utf8>>/binary,
                                            New_class/binary>>,
                                        Node,
                                        lustre@stylish@internal@flag:merge(
                                            Add_to_flags,
                                            lustre@stylish@internal@flag:add(
                                                64,
                                                Has
                                            )
                                        ),
                                        Transform,
                                        lists:append(New_styles, Styles),
                                        Attrs,
                                        Children,
                                        Remaining
                                    )
                            end
                    end;

                {height, Height} ->
                    case lustre@stylish@internal@flag:present(128, Has) of
                        true ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        false ->
                            case Height of
                                {px, Px@1} ->
                                    Val = <<(erlang:integer_to_binary(Px@1))/binary,
                                        "px"/utf8>>,
                                    Name = <<"height-px-"/utf8, Val/binary>>,
                                    gather_attr_recursive(
                                        <<<<<<<<(<<"he"/utf8>>)/binary,
                                                        " "/utf8>>/binary,
                                                    Name/binary>>/binary,
                                                " "/utf8>>/binary,
                                            Classes/binary>>,
                                        Node,
                                        lustre@stylish@internal@flag:add(
                                            128,
                                            Has
                                        ),
                                        Transform,
                                        [{single, Name, <<"height"/utf8>>, Val} |
                                            Styles],
                                        Attrs,
                                        Children,
                                        Remaining
                                    );

                                content ->
                                    gather_attr_recursive(
                                        <<<<(<<"hc"/utf8>>)/binary, " "/utf8>>/binary,
                                            Classes/binary>>,
                                        Node,
                                        lustre@stylish@internal@flag:add(
                                            68719476736,
                                            lustre@stylish@internal@flag:add(
                                                128,
                                                Has
                                            )
                                        ),
                                        Transform,
                                        Styles,
                                        Attrs,
                                        Children,
                                        Remaining
                                    );

                                {fill, Portion@1} ->
                                    case Portion@1 =:= 1 of
                                        true ->
                                            gather_attr_recursive(
                                                <<<<(<<"hf"/utf8>>)/binary,
                                                        " "/utf8>>/binary,
                                                    Classes/binary>>,
                                                Node,
                                                lustre@stylish@internal@flag:add(
                                                    137438953472,
                                                    lustre@stylish@internal@flag:add(
                                                        128,
                                                        Has
                                                    )
                                                ),
                                                Transform,
                                                Styles,
                                                Attrs,
                                                Children,
                                                Remaining
                                            );

                                        false ->
                                            gather_attr_recursive(
                                                <<<<<<<<Classes/binary,
                                                                " "/utf8>>/binary,
                                                            (<<"hfp"/utf8>>)/binary>>/binary,
                                                        " height-fill-"/utf8>>/binary,
                                                    (erlang:integer_to_binary(
                                                        Portion@1
                                                    ))/binary>>,
                                                Node,
                                                lustre@stylish@internal@flag:add(
                                                    137438953472,
                                                    lustre@stylish@internal@flag:add(
                                                        128,
                                                        Has
                                                    )
                                                ),
                                                Transform,
                                                [{single,
                                                        <<<<<<<<(<<"s"/utf8>>)/binary,
                                                                        "."/utf8>>/binary,
                                                                    (<<"c"/utf8>>)/binary>>/binary,
                                                                " > "/utf8>>/binary,
                                                            (lustre@stylish@internal@style:dot(
                                                                <<"height-fill-"/utf8,
                                                                    (erlang:integer_to_binary(
                                                                        Portion@1
                                                                    ))/binary>>
                                                            ))/binary>>,
                                                        <<"flex-grow"/utf8>>,
                                                        erlang:integer_to_binary(
                                                            Portion@1 * 100000
                                                        )} |
                                                    Styles],
                                                Attrs,
                                                Children,
                                                Remaining
                                            )
                                    end;

                                _ ->
                                    {Add_to_flags@1, New_class@1, New_styles@1} = render_height(
                                        Height
                                    ),
                                    gather_attr_recursive(
                                        <<<<Classes/binary, " "/utf8>>/binary,
                                            New_class@1/binary>>,
                                        Node,
                                        lustre@stylish@internal@flag:merge(
                                            Add_to_flags@1,
                                            lustre@stylish@internal@flag:add(
                                                128,
                                                Has
                                            )
                                        ),
                                        Transform,
                                        lists:append(New_styles@1, Styles),
                                        Attrs,
                                        Children,
                                        Remaining
                                    )
                            end
                    end;

                {describe, Description} ->
                    case Description of
                        main ->
                            gather_attr_recursive(
                                Classes,
                                add_node_name(<<"main"/utf8>>, Node),
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        navigation ->
                            gather_attr_recursive(
                                Classes,
                                add_node_name(<<"nav"/utf8>>, Node),
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        content_info ->
                            gather_attr_recursive(
                                Classes,
                                add_node_name(<<"footer"/utf8>>, Node),
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        complementary ->
                            gather_attr_recursive(
                                Classes,
                                add_node_name(<<"aside"/utf8>>, Node),
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        {heading, I} ->
                            case I =< 1 of
                                true ->
                                    gather_attr_recursive(
                                        Classes,
                                        add_node_name(<<"h1"/utf8>>, Node),
                                        Has,
                                        Transform,
                                        Styles,
                                        Attrs,
                                        Children,
                                        Remaining
                                    );

                                false ->
                                    case I < 7 of
                                        true ->
                                            gather_attr_recursive(
                                                Classes,
                                                add_node_name(
                                                    <<"h"/utf8,
                                                        (erlang:integer_to_binary(
                                                            I
                                                        ))/binary>>,
                                                    Node
                                                ),
                                                Has,
                                                Transform,
                                                Styles,
                                                Attrs,
                                                Children,
                                                Remaining
                                            );

                                        false ->
                                            gather_attr_recursive(
                                                Classes,
                                                add_node_name(
                                                    <<"h6"/utf8>>,
                                                    Node
                                                ),
                                                Has,
                                                Transform,
                                                Styles,
                                                Attrs,
                                                Children,
                                                Remaining
                                            )
                                    end
                            end;

                        paragraph ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        button ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                [lustre@attribute:attribute(
                                        <<"role"/utf8>>,
                                        <<"button"/utf8>>
                                    ) |
                                    Attrs],
                                Children,
                                Remaining
                            );

                        {label, Label} ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                [lustre@attribute:attribute(
                                        <<"aria-label"/utf8>>,
                                        Label
                                    ) |
                                    Attrs],
                                Children,
                                Remaining
                            );

                        live_polite ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                [lustre@attribute:attribute(
                                        <<"aria-live"/utf8>>,
                                        <<"polite"/utf8>>
                                    ) |
                                    Attrs],
                                Children,
                                Remaining
                            );

                        live_assertive ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                [lustre@attribute:attribute(
                                        <<"aria-live"/utf8>>,
                                        <<"assertive"/utf8>>
                                    ) |
                                    Attrs],
                                Children,
                                Remaining
                            )
                    end;

                {nearby, Location, Elem} ->
                    New_styles@2 = case Elem of
                        empty ->
                            Styles;

                        {text, _} ->
                            Styles;

                        {unstyled, _} ->
                            Styles;

                        {styled, Styled_styles, _} ->
                            lists:append(Styles, Styled_styles)
                    end,
                    gather_attr_recursive(
                        Classes,
                        Node,
                        Has,
                        Transform,
                        New_styles@2,
                        Attrs,
                        add_nearby_element(Location, Elem, Children),
                        Remaining
                    );

                {align_x, X} ->
                    case lustre@stylish@internal@flag:present(1073741824, Has) of
                        true ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        false ->
                            New_flags = case X of
                                center_x ->
                                    lustre@stylish@internal@flag:add(
                                        4398046511104,
                                        lustre@stylish@internal@flag:add(
                                            1073741824,
                                            Has
                                        )
                                    );

                                right ->
                                    lustre@stylish@internal@flag:add(
                                        1099511627776,
                                        lustre@stylish@internal@flag:add(
                                            1073741824,
                                            Has
                                        )
                                    );

                                _ ->
                                    lustre@stylish@internal@flag:add(
                                        1073741824,
                                        Has
                                    )
                            end,
                            gather_attr_recursive(
                                <<<<(align_x_name(X))/binary, " "/utf8>>/binary,
                                    Classes/binary>>,
                                Node,
                                New_flags,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            )
                    end;

                {align_y, Y} ->
                    case lustre@stylish@internal@flag:present(536870912, Has) of
                        true ->
                            gather_attr_recursive(
                                Classes,
                                Node,
                                Has,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            );

                        false ->
                            New_flags@1 = case Y of
                                center_y ->
                                    lustre@stylish@internal@flag:add(
                                        8796093022208,
                                        lustre@stylish@internal@flag:add(
                                            536870912,
                                            Has
                                        )
                                    );

                                bottom ->
                                    lustre@stylish@internal@flag:add(
                                        2199023255552,
                                        lustre@stylish@internal@flag:add(
                                            536870912,
                                            Has
                                        )
                                    );

                                _ ->
                                    lustre@stylish@internal@flag:add(
                                        536870912,
                                        Has
                                    )
                            end,
                            gather_attr_recursive(
                                <<<<(align_y_name(Y))/binary, " "/utf8>>/binary,
                                    Classes/binary>>,
                                Node,
                                New_flags@1,
                                Transform,
                                Styles,
                                Attrs,
                                Children,
                                Remaining
                            )
                    end
            end
    end.

-file("src/lustre/stylish/internal/model.gleam", 2843).
?DOC(false).
-spec as_row() -> layout_context().
as_row() ->
    as_row.

-file("src/lustre/stylish/internal/model.gleam", 2848).
?DOC(false).
-spec as_column() -> layout_context().
as_column() ->
    as_column.

-file("src/lustre/stylish/internal/model.gleam", 2853).
?DOC(false).
-spec as_el() -> layout_context().
as_el() ->
    as_el.

-file("src/lustre/stylish/internal/model.gleam", 2858).
?DOC(false).
-spec as_grid() -> layout_context().
as_grid() ->
    as_grid.

-file("src/lustre/stylish/internal/model.gleam", 2863).
?DOC(false).
-spec as_paragraph() -> layout_context().
as_paragraph() ->
    as_paragraph.

-file("src/lustre/stylish/internal/model.gleam", 2868).
?DOC(false).
-spec as_text_column() -> layout_context().
as_text_column() ->
    as_text_column.

-file("src/lustre/stylish/internal/model.gleam", 2907).
?DOC(false).
-spec html_class_string() -> binary().
html_class_string() ->
    <<"ui"/utf8>>.

-file("src/lustre/stylish/internal/model.gleam", 2933).
?DOC(false).
-spec focus_default_style() -> focus_style().
focus_default_style() ->
    {focus_style,
        none,
        {some,
            {shadow,
                {rgba, 155.0 / 255.0, 203.0 / 255.0, 1.0, 1.0},
                {0, 0},
                0,
                3}},
        none}.

-file("src/lustre/stylish/internal/model.gleam", 2928).
?DOC(false).
-spec default_options() -> option_record().
default_options() ->
    {option_record, allow_hover, focus_default_style(), layout}.

-file("src/lustre/stylish/internal/model.gleam", 2947).
?DOC(false).
-spec options_to_record(list(layout_option())) -> option_record().
options_to_record(Options) ->
    Initial = {none, none, none},
    {Hover_opt, Focus_opt, Mode_opt} = gleam@list:fold(
        Options,
        Initial,
        fun(Acc, Opt) ->
            {H, F, M} = Acc,
            case Opt of
                {hover_option, Hoverable} ->
                    case H of
                        none ->
                            {{some, Hoverable}, F, M};

                        {some, _} ->
                            Acc
                    end;

                {focus_style_option, Focus_style} ->
                    case F of
                        none ->
                            {H, {some, Focus_style}, M};

                        {some, _} ->
                            Acc
                    end;

                {render_mode_option, Render_mode} ->
                    case M of
                        none ->
                            {H, F, {some, Render_mode}};

                        {some, _} ->
                            Acc
                    end
            end
        end
    ),
    {option_record,
        gleam@option:unwrap(Hover_opt, allow_hover),
        gleam@option:unwrap(Focus_opt, focus_default_style()),
        gleam@option:unwrap(Mode_opt, layout)}.

-file("src/lustre/stylish/internal/model.gleam", 2980).
?DOC(false).
-spec no_style_sheet() -> embed_style().
no_style_sheet() ->
    no_style_sheet.

-file("src/lustre/stylish/internal/model.gleam", 2985).
?DOC(false).
-spec 'div'() -> node_name().
'div'() ->
    generic.

-file("src/lustre/stylish/internal/model.gleam", 2990).
?DOC(false).
-spec unstyled(lustre@vdom@vnode:element(CZL)) -> element(CZL).
unstyled(Html) ->
    {unstyled, fun(_) -> Html end}.

-file("src/lustre/stylish/internal/model.gleam", 3021).
?DOC(false).
-spec map(fun((CZW) -> CZX), element(CZW)) -> element(CZX).
map(Map_fn, El) ->
    case El of
        {styled, Styles, Html} ->
            {styled,
                Styles,
                fun(Add, Context) ->
                    lustre@element:map(Html(Add, Context), Map_fn)
                end};

        {unstyled, Html@1} ->
            {unstyled,
                fun(Context@1) ->
                    lustre@element:map(Html@1(Context@1), Map_fn)
                end};

        {text, Str} ->
            {text, Str};

        empty ->
            empty
    end.

-file("src/lustre/stylish/internal/model.gleam", 3036).
?DOC(false).
-spec map_attr(fun((DAA) -> DAB), attribute(DAC, DAA)) -> attribute(DAC, DAB).
map_attr(Map_fn, Attr) ->
    case Attr of
        no_attribute ->
            no_attribute;

        {describe, Description} ->
            {describe, Description};

        {align_x, X} ->
            {align_x, X};

        {align_y, Y} ->
            {align_y, Y};

        {width, X@1} ->
            {width, X@1};

        {height, X@2} ->
            {height, X@2};

        {class, Flag, Class} ->
            {class, Flag, Class};

        {style_class, Flag@1, Style} ->
            {style_class, Flag@1, Style};

        {nearby, Location, Elem} ->
            {nearby, Location, map(Map_fn, Elem)};

        {attr, _} ->
            no_attribute;

        {transform_component, Flag@2, Component} ->
            {transform_component, Flag@2, Component}
    end.

-file("src/lustre/stylish/internal/model.gleam", 3338).
?DOC(false).
-spec render_font_class_name(list(font())) -> binary().
render_font_class_name(Families) ->
    _pipe = Families,
    _pipe@10 = gleam@list:map(_pipe, fun(Font) -> case Font of
                serif ->
                    <<"serif"/utf8>>;

                sans_serif ->
                    <<"sans-serif"/utf8>>;

                monospace ->
                    <<"monospace"/utf8>>;

                {typeface, Name} ->
                    _pipe@1 = Name,
                    _pipe@2 = string:lowercase(_pipe@1),
                    _pipe@3 = gleam@string:split(_pipe@2, <<" "/utf8>>),
                    gleam@string:join(_pipe@3, <<"-"/utf8>>);

                {import_font, Name@1, _} ->
                    _pipe@4 = Name@1,
                    _pipe@5 = string:lowercase(_pipe@4),
                    _pipe@6 = gleam@string:split(_pipe@5, <<" "/utf8>>),
                    gleam@string:join(_pipe@6, <<"-"/utf8>>);

                {font_with, Name@2, _, _} ->
                    _pipe@7 = Name@2,
                    _pipe@8 = string:lowercase(_pipe@7),
                    _pipe@9 = gleam@string:split(_pipe@8, <<" "/utf8>>),
                    gleam@string:join(_pipe@9, <<"-"/utf8>>)
            end end),
    gleam@string:join(_pipe@10, <<"-"/utf8>>).

-file("src/lustre/stylish/internal/model.gleam", 3066).
?DOC(false).
-spec root_style() -> list(attribute(any(), any())).
root_style() ->
    Families = [{typeface, <<"Open Sans"/utf8>>},
        {typeface, <<"Helvetica"/utf8>>},
        {typeface, <<"Verdana"/utf8>>},
        sans_serif],
    [{style_class,
            256,
            {colored,
                <<"bg-"/utf8,
                    (format_color_class({rgba, 1.0, 1.0, 1.0, +0.0}))/binary>>,
                <<"background-color"/utf8>>,
                {rgba, 1.0, 1.0, 1.0, +0.0}}},
        {style_class,
            16384,
            {colored,
                <<"fc-"/utf8,
                    (format_color_class({rgba, +0.0, +0.0, +0.0, 1.0}))/binary>>,
                <<"color"/utf8>>,
                {rgba, +0.0, +0.0, +0.0, 1.0}}},
        {style_class, 16, {font_size, 20}},
        {style_class,
            32,
            {font_family, render_font_class_name(Families), Families}}].

-file("src/lustre/stylish/internal/model.gleam", 3120).
?DOC(false).
-spec to_html(embed_style(), element(DAU)) -> lustre@vdom@vnode:element(DAU).
to_html(Embed_style, Elem) ->
    case Elem of
        {styled, Styles, Html} ->
            Final_embed = case Embed_style of
                no_style_sheet ->
                    no_style_sheet;

                {only_dynamic, Opts, _} ->
                    {only_dynamic, Opts, Styles};

                {static_root_and_dynamic, Opts@1, _} ->
                    {static_root_and_dynamic, Opts@1, Styles}
            end,
            Html(Final_embed, as_el);

        {unstyled, Html@1} ->
            Html@1(as_el);

        {text, Text} ->
            lustre@element:text(Text);

        empty ->
            lustre@element:none()
    end.

-file("src/lustre/stylish/internal/model.gleam", 3102).
?DOC(false).
-spec render_root(
    list(layout_option()),
    list(attribute(any(), DAO)),
    element(DAO)
) -> lustre@vdom@vnode:element(DAO).
render_root(Option_list, Attributes, Child) ->
    Options = options_to_record(Option_list),
    Embed_style = case erlang:element(4, Options) of
        no_static_style_sheet ->
            {only_dynamic, Options, []};

        _ ->
            {static_root_and_dynamic, Options, []}
    end,
    Root_element = element(as_el, generic, Attributes, {unkeyed, [Child]}),
    to_html(Embed_style, Root_element).

-file("src/lustre/stylish/internal/model.gleam", 3142).
?DOC(false).
-spec add_when(boolean(), attribute(DAX, DAY), list(attribute(DAX, DAY))) -> list(attribute(DAX, DAY)).
add_when(Condition, Attr, To) ->
    case Condition of
        true ->
            [Attr | To];

        false ->
            To
    end.

-file("src/lustre/stylish/internal/model.gleam", 3154).
?DOC(false).
-spec is_content(length()) -> boolean().
is_content(Len) ->
    case Len of
        content ->
            true;

        {max, _, L} ->
            is_content(L);

        {min, _, L@1} ->
            is_content(L@1);

        _ ->
            false
    end.

-file("src/lustre/stylish/internal/model.gleam", 3164).
?DOC(false).
-spec filter(list(attribute(DBH, DBI))) -> list(attribute(DBH, DBI)).
filter(Attrs) ->
    {Found@1, _} = gleam@list:fold_right(
        Attrs,
        {[], gleam@set:new()},
        fun(Acc, X) ->
            {Found, Has} = Acc,
            case X of
                no_attribute ->
                    {Found, Has};

                {class, _, _} ->
                    {[X | Found], Has};

                {attr, _} ->
                    {[X | Found], Has};

                {style_class, _, _} ->
                    {[X | Found], Has};

                {width, _} ->
                    case gleam@set:contains(Has, <<"width"/utf8>>) of
                        true ->
                            {Found, Has};

                        false ->
                            {[X | Found],
                                gleam@set:insert(Has, <<"width"/utf8>>)}
                    end;

                {height, _} ->
                    case gleam@set:contains(Has, <<"height"/utf8>>) of
                        true ->
                            {Found, Has};

                        false ->
                            {[X | Found],
                                gleam@set:insert(Has, <<"height"/utf8>>)}
                    end;

                {describe, _} ->
                    case gleam@set:contains(Has, <<"described"/utf8>>) of
                        true ->
                            {Found, Has};

                        false ->
                            {[X | Found],
                                gleam@set:insert(Has, <<"described"/utf8>>)}
                    end;

                {nearby, _, _} ->
                    {[X | Found], Has};

                {align_x, _} ->
                    case gleam@set:contains(Has, <<"align-x"/utf8>>) of
                        true ->
                            {Found, Has};

                        false ->
                            {[X | Found],
                                gleam@set:insert(Has, <<"align-x"/utf8>>)}
                    end;

                {align_y, _} ->
                    case gleam@set:contains(Has, <<"align-y"/utf8>>) of
                        true ->
                            {Found, Has};

                        false ->
                            {[X | Found],
                                gleam@set:insert(Has, <<"align-y"/utf8>>)}
                    end;

                {transform_component, _, _} ->
                    case gleam@set:contains(Has, <<"transform"/utf8>>) of
                        true ->
                            {Found, Has};

                        false ->
                            {[X | Found],
                                gleam@set:insert(Has, <<"transform"/utf8>>)}
                    end
            end
        end
    ),
    Found@1.

-file("src/lustre/stylish/internal/model.gleam", 3212).
?DOC(false).
-spec get(list(attribute(DBP, DBQ)), fun((attribute(DBP, DBQ)) -> boolean())) -> list(attribute(DBP, DBQ)).
get(Attrs, Is_attr) ->
    _pipe = Attrs,
    _pipe@1 = filter(_pipe),
    gleam@list:fold_right(_pipe@1, [], fun(Found, X) -> case Is_attr(X) of
                true ->
                    [X | Found];

                false ->
                    Found
            end end).

-file("src/lustre/stylish/internal/model.gleam", 3227).
?DOC(false).
-spec get_spacing(list(attribute(any(), any())), {integer(), integer()}) -> {integer(),
    integer()}.
get_spacing(Attrs, Default) ->
    _pipe = Attrs,
    _pipe@1 = gleam@list:fold_right(_pipe, none, fun(Acc, Attr) -> case Acc of
                {some, X} ->
                    {some, X};

                none ->
                    case Attr of
                        {style_class, _, {spacing_style, _, X@1, Y}} ->
                            {some, {X@1, Y}};

                        _ ->
                            none
                    end
            end end),
    gleam@option:unwrap(_pipe@1, Default).

-file("src/lustre/stylish/internal/model.gleam", 3246).
?DOC(false).
-spec get_width(list(attribute(any(), any()))) -> gleam@option:option(length()).
get_width(Attrs) ->
    _pipe = Attrs,
    gleam@list:fold_right(_pipe, none, fun(Acc, Attr) -> case Acc of
                {some, X} ->
                    {some, X};

                none ->
                    case Attr of
                        {width, Len} ->
                            {some, Len};

                        _ ->
                            none
                    end
            end end).

-file("src/lustre/stylish/internal/model.gleam", 3261).
?DOC(false).
-spec get_height(list(attribute(any(), any()))) -> gleam@option:option(length()).
get_height(Attrs) ->
    _pipe = Attrs,
    gleam@list:fold_right(_pipe, none, fun(Acc, Attr) -> case Acc of
                {some, X} ->
                    {some, X};

                none ->
                    case Attr of
                        {height, Len} ->
                            {some, Len};

                        _ ->
                            none
                    end
            end end).

-file("src/lustre/stylish/internal/model.gleam", 3276).
?DOC(false).
-spec extract_spacing_and_padding(list(attribute(any(), any()))) -> {gleam@option:option(padding()),
    gleam@option:option(spacing())}.
extract_spacing_and_padding(Attrs) ->
    gleam@list:fold_right(
        Attrs,
        {none, none},
        fun(Acc, Attr) ->
            {Pad, Spacing} = Acc,
            {case Pad of
                    {some, _} ->
                        Pad;

                    none ->
                        case Attr of
                            {style_class, _, {padding_style, Name, T, R, B, L}} ->
                                {some, {padding, Name, T, R, B, L}};

                            _ ->
                                none
                        end
                end, case Spacing of
                    {some, _} ->
                        Spacing;

                    none ->
                        case Attr of
                            {style_class, _, {spacing_style, Name@1, X, Y}} ->
                                {some, {spaced, Name@1, X, Y}};

                            _ ->
                                none
                        end
                end}
        end
    ).

-file("src/lustre/stylish/internal/model.gleam", 3305).
?DOC(false).
-spec only_styles(list(attribute(any(), any()))) -> list(style()).
only_styles(Attrs) ->
    gleam@list:fold_right(Attrs, [], fun(Acc, Attr) -> case Attr of
                {style_class, _, Style} ->
                    [Style | Acc];

                _ ->
                    Acc
            end end).

-file("src/lustre/stylish/internal/model.gleam", 3315).
?DOC(false).
-spec reduce_styles_recursive(
    gleam@set:set(binary()),
    list(style()),
    list(style())
) -> list(style()).
reduce_styles_recursive(Cache, Found, Styles) ->
    case Styles of
        [] ->
            Found;

        [Head | Remaining] ->
            Style_name = get_style_name(Head),
            case gleam@set:contains(Cache, Style_name) of
                true ->
                    reduce_styles_recursive(Cache, Found, Remaining);

                false ->
                    reduce_styles_recursive(
                        gleam@set:insert(Cache, Style_name),
                        [Head | Found],
                        Remaining
                    )
            end
    end.

-file("src/lustre/stylish/internal/model.gleam", 3375).
?DOC(false).
-spec variant_name(variant()) -> binary().
variant_name(Variant) ->
    case Variant of
        {variant_active, Name} ->
            Name;

        {variant_off, Name@1} ->
            <<Name@1/binary, "-0"/utf8>>;

        {variant_indexed, Name@2, Index} ->
            <<<<Name@2/binary, "-"/utf8>>/binary,
                (erlang:integer_to_binary(Index))/binary>>
    end.

-file("src/lustre/stylish/internal/model.gleam", 3399).
?DOC(false).
-spec box_shadow_class(shadow()) -> binary().
box_shadow_class(Shadow) ->
    {shadow, Color, Offset, Blur, Size} = Shadow,
    {X, Y} = Offset,
    <<<<<<<<<<<<<<<<<<"box-shadow-"/utf8, (erlang:integer_to_binary(X))/binary>>/binary,
                                    "-"/utf8>>/binary,
                                (erlang:integer_to_binary(Y))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(Blur))/binary>>/binary,
                    "-"/utf8>>/binary,
                (erlang:integer_to_binary(Size))/binary>>/binary,
            "-"/utf8>>/binary,
        (format_color_class(Color))/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 3415).
?DOC(false).
-spec text_shadow_class(shadow()) -> binary().
text_shadow_class(Shadow) ->
    {shadow, Color, Offset, Blur, Size} = Shadow,
    {X, Y} = Offset,
    <<<<<<<<<<<<<<<<<<"text-shadow-"/utf8,
                                        (erlang:integer_to_binary(X))/binary>>/binary,
                                    "-"/utf8>>/binary,
                                (erlang:integer_to_binary(Y))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(Blur))/binary>>/binary,
                    "-"/utf8>>/binary,
                (erlang:integer_to_binary(Size))/binary>>/binary,
            "-"/utf8>>/binary,
        (format_color_class(Color))/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 3431).
?DOC(false).
-spec padding_name(integer(), integer(), integer(), integer()) -> binary().
padding_name(Top, Right, Bottom, Left) ->
    <<<<<<<<<<<<<<"pad-"/utf8, (erlang:integer_to_binary(Top))/binary>>/binary,
                            "-"/utf8>>/binary,
                        (erlang:integer_to_binary(Right))/binary>>/binary,
                    "-"/utf8>>/binary,
                (erlang:integer_to_binary(Bottom))/binary>>/binary,
            "-"/utf8>>/binary,
        (erlang:integer_to_binary(Left))/binary>>.

-file("src/lustre/stylish/internal/model.gleam", 3443).
?DOC(false).
-spec untransformed() -> transformation().
untransformed() ->
    untransformed.

-file("src/lustre/stylish/internal/model.gleam", 3448).
?DOC(false).
-spec html_class_attr(binary()) -> attribute(any(), any()).
html_class_attr(Classes) ->
    {attr, lustre@attribute:class(Classes)}.

-file("src/lustre/stylish/internal/model.gleam", 3453).
?DOC(false).
-spec reduce_recursive(list(style()), list({binary(), style()})) -> list(style()).
reduce_recursive(Found, Styles) ->
    case Styles of
        [] ->
            Found;

        [{_, Head}] ->
            [Head | Found];

        [{Head_name, Head@1}, {Other_name, Other} | Remaining] ->
            case Head_name =:= Other_name of
                false ->
                    reduce_recursive(
                        [Head@1 | Found],
                        [{Other_name, Other} | Remaining]
                    );

                true ->
                    reduce_recursive(Found, [{Other_name, Other} | Remaining])
            end
    end.

-file("src/lustre/stylish/internal/model.gleam", 3470).
?DOC(false).
-spec tag(binary()) -> node_name().
tag(Name) ->
    {node_name, Name}.
