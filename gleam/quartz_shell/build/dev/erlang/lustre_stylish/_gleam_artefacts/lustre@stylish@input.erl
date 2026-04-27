-module(lustre@stylish@input).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/input.gleam").
-export([label_above/2, label_below/2, label_left/2, label_right/2, label_hidden/1, placeholder/2, focused_on_load/0, button/2, checkbox/2, default_checkbox/1, text_input/2, spell_checked/2, search/2, username/2, email/2, new_password/2, current_password/2, multiline/2, slider/2, thumb/1, default_thumb/0, radio/2, radio_row/2, option/2, option_with/2]).
-export_type([label/1, label_location/0, placeholder/1, button_config/1, checkbox_config/1, text_config/1, password_config/1, multiline_config/1, text_input_type/0, slider_config/1, thumb/1, radio_config/2, layout_type/0, radio_option/2, option_state/0]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " Form input elements for lustre_stylish\n"
    "\n"
    " This module provides form input elements matching elm-ui's Element.Input API.\n"
    "\n"
    " All input elements have required labels for accessibility.\n"
).

-opaque label(FQN) :: {label,
        label_location(),
        list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FQN)),
        lustre@stylish@internal@model:element(FQN)} |
    {hidden_label, binary()}.

-type label_location() :: on_right | on_left | above | below.

-opaque placeholder(FQO) :: {placeholder,
        list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FQO)),
        lustre@stylish@internal@model:element(FQO)}.

-type button_config(FQP) :: {button_config,
        gleam@option:option(FQP),
        lustre@stylish@internal@model:element(FQP)}.

-type checkbox_config(FQQ) :: {checkbox_config,
        fun((boolean()) -> FQQ),
        fun((boolean()) -> lustre@stylish@internal@model:element(FQQ)),
        boolean(),
        label(FQQ)}.

-type text_config(FQR) :: {text_config,
        fun((binary()) -> FQR),
        binary(),
        gleam@option:option(placeholder(FQR)),
        label(FQR)}.

-type password_config(FQS) :: {password_config,
        fun((binary()) -> FQS),
        binary(),
        gleam@option:option(placeholder(FQS)),
        label(FQS),
        boolean()}.

-type multiline_config(FQT) :: {multiline_config,
        fun((binary()) -> FQT),
        binary(),
        gleam@option:option(placeholder(FQT)),
        label(FQT),
        boolean()}.

-type text_input_type() :: {text_input_node, binary()} | text_area.

-type slider_config(FQU) :: {slider_config,
        fun((float()) -> FQU),
        label(FQU),
        float(),
        float(),
        float(),
        thumb(FQU),
        gleam@option:option(float())}.

-opaque thumb(FQV) :: {thumb,
        list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FQV))}.

-type radio_config(FQW, FQX) :: {radio_config,
        fun((FQX) -> FQW),
        list(radio_option(FQX, FQW)),
        gleam@option:option(FQX),
        label(FQW)}.

-type layout_type() :: row | column.

-opaque radio_option(FQY, FQZ) :: {radio_option,
        FQY,
        fun((option_state()) -> lustre@stylish@internal@model:element(FQZ))}.

-type option_state() :: idle | focused | selected.

-file("src/lustre/stylish/input.gleam", 46).
?DOC(" Create a label positioned above the input\n").
-spec label_above(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FRA)),
    lustre@stylish@internal@model:element(FRA)
) -> label(FRA).
label_above(Attributes, Content) ->
    {label, above, Attributes, Content}.

-file("src/lustre/stylish/input.gleam", 54).
?DOC(" Create a label positioned below the input\n").
-spec label_below(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FRF)),
    lustre@stylish@internal@model:element(FRF)
) -> label(FRF).
label_below(Attributes, Content) ->
    {label, below, Attributes, Content}.

-file("src/lustre/stylish/input.gleam", 62).
?DOC(" Create a label positioned to the left of the input\n").
-spec label_left(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FRK)),
    lustre@stylish@internal@model:element(FRK)
) -> label(FRK).
label_left(Attributes, Content) ->
    {label, on_left, Attributes, Content}.

-file("src/lustre/stylish/input.gleam", 70).
?DOC(" Create a label positioned to the right of the input\n").
-spec label_right(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FRP)),
    lustre@stylish@internal@model:element(FRP)
) -> label(FRP).
label_right(Attributes, Content) ->
    {label, on_right, Attributes, Content}.

-file("src/lustre/stylish/input.gleam", 78).
?DOC(" Create a hidden label (for accessibility only).\n").
-spec label_hidden(binary()) -> label(any()).
label_hidden(Text) ->
    {hidden_label, Text}.

-file("src/lustre/stylish/input.gleam", 82).
-spec is_hidden_label(label(any())) -> boolean().
is_hidden_label(Label) ->
    case Label of
        {hidden_label, _} ->
            true;

        _ ->
            false
    end.

-file("src/lustre/stylish/input.gleam", 99).
?DOC(" Create placeholder text for an input\n").
-spec placeholder(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FRY)),
    lustre@stylish@internal@model:element(FRY)
) -> placeholder(FRY).
placeholder(Attributes, Content) ->
    {placeholder, Attributes, Content}.

-file("src/lustre/stylish/input.gleam", 111).
?DOC(" Mark an input to be focused when the page loads\n").
-spec focused_on_load() -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any()).
focused_on_load() ->
    {attr, lustre@attribute:attribute(<<"autofocus"/utf8>>, <<"true"/utf8>>)}.

-file("src/lustre/stylish/input.gleam", 166).
?DOC(" Check if an attribute is a focus pseudo-selector\n").
-spec has_focus_style(
    lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any())
) -> boolean().
has_focus_style(Attr) ->
    case Attr of
        {style_class, _, {pseudo_selector, focus, _}} ->
            true;

        _ ->
            false
    end.

-file("src/lustre/stylish/input.gleam", 158).
?DOC(" Check if any attribute contains a focus style, if not add \"focusable\" class\n").
-spec focus_default(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FSK))
) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FSK).
focus_default(Attrs) ->
    case gleam@list:any(Attrs, fun has_focus_style/1) of
        true ->
            no_attribute;

        false ->
            lustre@stylish@internal@model:html_class_attr(<<"focusable"/utf8>>)
    end.

-file("src/lustre/stylish/input.gleam", 122).
?DOC(
    " A button with optional onClick behavior.\n"
    " \n"
    " The button will trigger on click. (TODO: Add Enter and Space key support)\n"
).
-spec button(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FSF)),
    button_config(FSF)
) -> lustre@stylish@internal@model:element(FSF).
button(Attributes, Config) ->
    Base_attrs = [lustre@stylish:width(content),
        lustre@stylish:height(content),
        lustre@stylish@internal@model:html_class_attr(
            <<<<<<<<<<<<(<<"ccx"/utf8>>)/binary, " "/utf8>>/binary,
                                (<<"ccy"/utf8>>)/binary>>/binary,
                            " "/utf8>>/binary,
                        (<<"sbt"/utf8>>)/binary>>/binary,
                    " "/utf8>>/binary,
                (<<"notxt"/utf8>>)/binary>>
        ),
        {class, 2097152, <<"cptr"/utf8>>},
        focus_default(Attributes),
        {describe, button},
        {attr, lustre@attribute:attribute(<<"tabindex"/utf8>>, <<"0"/utf8>>)}],
    Interactive_attrs = case erlang:element(2, Config) of
        none ->
            [{attr,
                    lustre@attribute:attribute(
                        <<"disabled"/utf8>>,
                        <<"true"/utf8>>
                    )}];

        {some, Msg} ->
            [{attr, lustre@event:on_click(Msg)}]
    end,
    lustre@stylish@internal@model:element(
        as_el,
        {node_name, <<"div"/utf8>>},
        lists:append([Base_attrs, Interactive_attrs, Attributes]),
        {unkeyed, [erlang:element(3, Config)]}
    ).

-file("src/lustre/stylish/input.gleam", 791).
-spec apply_label(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FWT)),
    label(FWT),
    lustre@stylish@internal@model:element(FWT)
) -> lustre@stylish@internal@model:element(FWT).
apply_label(Attrs, Label, Input) ->
    case Label of
        {hidden_label, Text} ->
            lustre@stylish@internal@model:element(
                as_column,
                {node_name, <<"label"/utf8>>},
                [{attr, lustre@attribute:attribute(<<"aria-label"/utf8>>, Text)} |
                    Attrs],
                {unkeyed, [Input]}
            );

        {label, Position, Label_attrs, Label_content} ->
            Label_el = lustre@stylish@internal@model:element(
                as_el,
                generic,
                Label_attrs,
                {unkeyed, [Label_content]}
            ),
            case Position of
                above ->
                    lustre@stylish@internal@model:element(
                        as_column,
                        {node_name, <<"label"/utf8>>},
                        Attrs,
                        {unkeyed, [Label_el, Input]}
                    );

                below ->
                    lustre@stylish@internal@model:element(
                        as_column,
                        {node_name, <<"label"/utf8>>},
                        Attrs,
                        {unkeyed, [Input, Label_el]}
                    );

                on_right ->
                    lustre@stylish@internal@model:element(
                        as_row,
                        {node_name, <<"label"/utf8>>},
                        Attrs,
                        {unkeyed, [Input, Label_el]}
                    );

                on_left ->
                    lustre@stylish@internal@model:element(
                        as_row,
                        {node_name, <<"label"/utf8>>},
                        Attrs,
                        {unkeyed, [Label_el, Input]}
                    )
            end
    end.

-file("src/lustre/stylish/input.gleam", 183).
?DOC(" A checkbox input.\n").
-spec checkbox(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FSQ)),
    checkbox_config(FSQ)
) -> lustre@stylish@internal@model:element(FSQ).
checkbox(Attributes, Config) ->
    Checkbox_attrs = [case is_hidden_label(erlang:element(5, Config)) of
            true ->
                no_attribute;

            false ->
                lustre@stylish:spacing(6)
        end, {attr,
            lustre@event:on_click(
                (erlang:element(2, Config))(not erlang:element(4, Config))
            )}, {describe, live_polite}, {attr,
            lustre@attribute:attribute(<<"tabindex"/utf8>>, <<"0"/utf8>>)}, {class,
            2097152,
            <<"cptr"/utf8>>}, {attr,
            lustre@attribute:attribute(<<"role"/utf8>>, <<"checkbox"/utf8>>)}, {attr,
            lustre@attribute:attribute(
                <<"aria-checked"/utf8>>,
                case erlang:element(4, Config) of
                    true ->
                        <<"true"/utf8>>;

                    false ->
                        <<"false"/utf8>>
                end
            )}, lustre@stylish:width({fill, 1})],
    Icon_el = lustre@stylish@internal@model:element(
        as_el,
        generic,
        [{align_y, center_y},
            lustre@stylish:height({fill, 1}),
            lustre@stylish:width(content)],
        {unkeyed, [(erlang:element(3, Config))(erlang:element(4, Config))]}
    ),
    apply_label(
        lists:append([Checkbox_attrs, Attributes]),
        erlang:element(5, Config),
        Icon_el
    ).

-file("src/lustre/stylish/input.gleam", 228).
?DOC(" The default checkbox icon (blue with checkmark when checked)\n").
-spec default_checkbox(boolean()) -> lustre@stylish@internal@model:element(any()).
default_checkbox(Checked) ->
    Check_color = lustre@stylish:rgb(59.0 / 255.0, 153.0 / 255.0, 252.0 / 255.0),
    Unchecked_color = lustre@stylish:rgb(
        211.0 / 255.0,
        211.0 / 255.0,
        211.0 / 255.0
    ),
    White = lustre@stylish:rgb(1.0, 1.0, 1.0),
    lustre@stylish:el(
        [lustre@stylish:width(lustre@stylish:px(14)),
            lustre@stylish:height(lustre@stylish:px(14)),
            lustre@stylish@font:color(White),
            {align_y, center_y},
            lustre@stylish@font:size(9),
            {class, 4096, <<"tc"/utf8>>},
            lustre@stylish@border:rounded(3),
            lustre@stylish@border:color(case Checked of
                    true ->
                        Check_color;

                    false ->
                        Unchecked_color
                end),
            lustre@stylish@border:shadow(
                {shadow_config, {+0.0, +0.0}, 1.0, case Checked of
                        true ->
                            +0.0;

                        false ->
                            1.0
                    end, case Checked of
                        true ->
                            lustre@stylish:rgba(
                                238.0 / 255.0,
                                238.0 / 255.0,
                                238.0 / 255.0,
                                +0.0
                            );

                        false ->
                            lustre@stylish:rgb(
                                238.0 / 255.0,
                                238.0 / 255.0,
                                238.0 / 255.0
                            )
                    end}
            ),
            lustre@stylish@background:color(case Checked of
                    true ->
                        Check_color;

                    false ->
                        White
                end),
            lustre@stylish@border:width(case Checked of
                    true ->
                        0;

                    false ->
                        1
                end),
            {nearby,
                in_front,
                lustre@stylish:el(
                    [lustre@stylish@border:color(White),
                        lustre@stylish:height(lustre@stylish:px(6)),
                        lustre@stylish:width(lustre@stylish:px(9)),
                        {transform_component,
                            16777216,
                            {rotate, {+0.0, +0.0, 1.0}, -45.0}},
                        {align_x, center_x},
                        {align_y, center_y},
                        {transform_component, 67108864, {move_y, -1.0}},
                        {style_class,
                            1,
                            {transparency,
                                <<"transparent"/utf8>>,
                                case Checked of
                                    true ->
                                        1.0;

                                    false ->
                                        +0.0
                                end}},
                        lustre@stylish@border:width_each(
                            {width_each_config, 0, 0, 2, 2}
                        )],
                    empty
                )}],
        empty
    ).

-file("src/lustre/stylish/input.gleam", 533).
-spec default_text_box_style() -> list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), any())).
default_text_box_style() ->
    [lustre@stylish:padding_xy(12, 12),
        lustre@stylish@border:rounded(3),
        lustre@stylish@border:color(
            lustre@stylish:rgb(186.0 / 255.0, 189.0 / 255.0, 182.0 / 255.0)
        ),
        lustre@stylish@background:color(lustre@stylish:rgb(1.0, 1.0, 1.0)),
        lustre@stylish@border:width(1),
        lustre@stylish:spacing(5),
        lustre@stylish:width({fill, 1}),
        lustre@stylish:height(content)].

-file("src/lustre/stylish/input.gleam", 479).
-spec text_helper(
    text_input_type(),
    boolean(),
    gleam@option:option(binary()),
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FUM)),
    fun((binary()) -> FUM),
    binary(),
    label(FUM)
) -> lustre@stylish@internal@model:element(FUM).
text_helper(
    Input_type,
    Spellchecked,
    Autofill,
    Attributes,
    On_change,
    Value,
    Label
) ->
    Node_name = case Input_type of
        {text_input_node, _} ->
            <<"input"/utf8>>;

        text_area ->
            <<"textarea"/utf8>>
    end,
    Type_attr = case Input_type of
        {text_input_node, T} ->
            [{attr, lustre@attribute:attribute(<<"type"/utf8>>, T)}];

        text_area ->
            []
    end,
    Autofill_attr = case Autofill of
        {some, Name} ->
            [{attr, lustre@attribute:attribute(<<"autocomplete"/utf8>>, Name)}];

        none ->
            []
    end,
    Spellcheck_attr = case Spellchecked of
        true ->
            [{attr,
                    lustre@attribute:attribute(
                        <<"spellcheck"/utf8>>,
                        <<"true"/utf8>>
                    )}];

        false ->
            [{attr,
                    lustre@attribute:attribute(
                        <<"spellcheck"/utf8>>,
                        <<"false"/utf8>>
                    )}]
    end,
    Input_attrs = lists:append(
        [[{attr, lustre@attribute:value(Value)},
                {attr, lustre@event:on_input(On_change)},
                {attr,
                    lustre@attribute:attribute(
                        <<"tabindex"/utf8>>,
                        <<"0"/utf8>>
                    )}],
            Type_attr,
            Autofill_attr,
            Spellcheck_attr,
            default_text_box_style(),
            Attributes]
    ),
    Input_el = lustre@stylish@internal@model:element(
        as_el,
        {node_name, Node_name},
        Input_attrs,
        {unkeyed, []}
    ),
    apply_label([], Label, Input_el).

-file("src/lustre/stylish/input.gleam", 309).
?DOC(" A basic text input.\n").
-spec text_input(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FSX)),
    text_config(FSX)
) -> lustre@stylish@internal@model:element(FSX).
text_input(Attributes, Config) ->
    text_helper(
        {text_input_node, <<"text"/utf8>>},
        false,
        none,
        Attributes,
        erlang:element(2, Config),
        erlang:element(3, Config),
        erlang:element(5, Config)
    ).

-file("src/lustre/stylish/input.gleam", 335).
?DOC(" A text input with spell checking enabled.\n").
-spec spell_checked(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FTC)),
    text_config(FTC)
) -> lustre@stylish@internal@model:element(FTC).
spell_checked(Attributes, Config) ->
    text_helper(
        {text_input_node, <<"text"/utf8>>},
        true,
        none,
        Attributes,
        erlang:element(2, Config),
        erlang:element(3, Config),
        erlang:element(5, Config)
    ).

-file("src/lustre/stylish/input.gleam", 351).
?DOC(" A search input (provides browser hints for search).\n").
-spec search(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FTH)),
    text_config(FTH)
) -> lustre@stylish@internal@model:element(FTH).
search(Attributes, Config) ->
    text_helper(
        {text_input_node, <<"search"/utf8>>},
        false,
        none,
        Attributes,
        erlang:element(2, Config),
        erlang:element(3, Config),
        erlang:element(5, Config)
    ).

-file("src/lustre/stylish/input.gleam", 367).
?DOC(" A username input (helps browser autofill).\n").
-spec username(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FTM)),
    text_config(FTM)
) -> lustre@stylish@internal@model:element(FTM).
username(Attributes, Config) ->
    text_helper(
        {text_input_node, <<"text"/utf8>>},
        false,
        {some, <<"username"/utf8>>},
        Attributes,
        erlang:element(2, Config),
        erlang:element(3, Config),
        erlang:element(5, Config)
    ).

-file("src/lustre/stylish/input.gleam", 383).
?DOC(" An email input (helps browser autofill and validation).\n").
-spec email(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FTR)),
    text_config(FTR)
) -> lustre@stylish@internal@model:element(FTR).
email(Attributes, Config) ->
    text_helper(
        {text_input_node, <<"email"/utf8>>},
        false,
        {some, <<"email"/utf8>>},
        Attributes,
        erlang:element(2, Config),
        erlang:element(3, Config),
        erlang:element(5, Config)
    ).

-file("src/lustre/stylish/input.gleam", 399).
?DOC(" A new password input (helps browser autofill).\n").
-spec new_password(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FTW)),
    password_config(FTW)
) -> lustre@stylish@internal@model:element(FTW).
new_password(Attributes, Config) ->
    text_helper({text_input_node, case erlang:element(6, Config) of
                true ->
                    <<"text"/utf8>>;

                false ->
                    <<"password"/utf8>>
            end}, false, {some, <<"new-password"/utf8>>}, Attributes, erlang:element(
            2,
            Config
        ), erlang:element(3, Config), erlang:element(5, Config)).

-file("src/lustre/stylish/input.gleam", 429).
?DOC(" A current password input (helps browser autofill).\n").
-spec current_password(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FUB)),
    password_config(FUB)
) -> lustre@stylish@internal@model:element(FUB).
current_password(Attributes, Config) ->
    text_helper({text_input_node, case erlang:element(6, Config) of
                true ->
                    <<"text"/utf8>>;

                false ->
                    <<"password"/utf8>>
            end}, false, {some, <<"current-password"/utf8>>}, Attributes, erlang:element(
            2,
            Config
        ), erlang:element(3, Config), erlang:element(5, Config)).

-file("src/lustre/stylish/input.gleam", 448).
?DOC(" A multiline text input (textarea).\n").
-spec multiline(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FUG)),
    multiline_config(FUG)
) -> lustre@stylish@internal@model:element(FUG).
multiline(Attributes, Config) ->
    text_helper(
        text_area,
        erlang:element(6, Config),
        none,
        Attributes,
        erlang:element(2, Config),
        erlang:element(3, Config),
        erlang:element(5, Config)
    ).

-file("src/lustre/stylish/input.gleam", 551).
?DOC(" A slider for selecting numeric values.\n").
-spec slider(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FUU)),
    slider_config(FUU)
) -> lustre@stylish@internal@model:element(FUU).
slider(Attributes, Config) ->
    Step_attr = case erlang:element(8, Config) of
        none ->
            lustre@attribute:attribute(<<"step"/utf8>>, <<"any"/utf8>>);

        {some, S} ->
            lustre@attribute:attribute(
                <<"step"/utf8>>,
                gleam_stdlib:float_to_string(S)
            )
    end,
    Slider_attrs = lists:append(
        [[{attr, lustre@attribute:attribute(<<"type"/utf8>>, <<"range"/utf8>>)},
                {attr, Step_attr},
                {attr,
                    lustre@attribute:attribute(
                        <<"min"/utf8>>,
                        gleam_stdlib:float_to_string(erlang:element(4, Config))
                    )},
                {attr,
                    lustre@attribute:attribute(
                        <<"max"/utf8>>,
                        gleam_stdlib:float_to_string(erlang:element(5, Config))
                    )},
                {attr,
                    lustre@attribute:attribute(
                        <<"value"/utf8>>,
                        gleam_stdlib:float_to_string(erlang:element(6, Config))
                    )},
                {attr,
                    lustre@event:on_input(
                        fun(Val_str) ->
                            case gleam_stdlib:parse_float(Val_str) of
                                {ok, Val} ->
                                    (erlang:element(2, Config))(Val);

                                {error, _} ->
                                    (erlang:element(2, Config))(+0.0)
                            end
                        end
                    )},
                {attr,
                    lustre@attribute:attribute(
                        <<"tabindex"/utf8>>,
                        <<"0"/utf8>>
                    )},
                lustre@stylish:width({fill, 1})],
            Attributes]
    ),
    Slider_el = lustre@stylish@internal@model:element(
        as_el,
        {node_name, <<"input"/utf8>>},
        Slider_attrs,
        {unkeyed, []}
    ),
    apply_label([case is_hidden_label(erlang:element(3, Config)) of
                true ->
                    no_attribute;

                false ->
                    lustre@stylish:spacing(5)
            end, {describe, live_polite}], erlang:element(3, Config), Slider_el).

-file("src/lustre/stylish/input.gleam", 622).
?DOC(" Create a custom slider thumb\n").
-spec thumb(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FUZ))
) -> thumb(FUZ).
thumb(Attributes) ->
    {thumb, Attributes}.

-file("src/lustre/stylish/input.gleam", 627).
?DOC(" The default slider thumb (small circle)\n").
-spec default_thumb() -> thumb(any()).
default_thumb() ->
    {thumb,
        [lustre@stylish:width(lustre@stylish:px(16)),
            lustre@stylish:height(lustre@stylish:px(16)),
            lustre@stylish@border:rounded(8),
            lustre@stylish@border:width(1),
            lustre@stylish@border:color(lustre@stylish:rgb(0.5, 0.5, 0.5)),
            lustre@stylish@background:color(lustre@stylish:rgb(1.0, 1.0, 1.0))]}.

-file("src/lustre/stylish/input.gleam", 706).
-spec render_option(
    fun((FWA) -> FWB),
    gleam@option:option(FWA),
    radio_option(FWA, FWB)
) -> lustre@stylish@internal@model:element(FWB).
render_option(On_change, Selected, Radio_option) ->
    {radio_option, Value, State_view} = Radio_option,
    Is_selected = Selected =:= {some, Value},
    State = case Is_selected of
        true ->
            selected;

        false ->
            idle
    end,
    lustre@stylish:el(
        [{class, 2097152, <<"cptr"/utf8>>},
            {attr, lustre@event:on_click(On_change(Value))},
            {attr,
                lustre@attribute:attribute(<<"tabindex"/utf8>>, <<"0"/utf8>>)},
            {attr,
                lustre@attribute:attribute(<<"role"/utf8>>, <<"radio"/utf8>>)},
            {attr,
                lustre@attribute:attribute(
                    <<"aria-checked"/utf8>>,
                    case Is_selected of
                        true ->
                            <<"true"/utf8>>;

                        false ->
                            <<"false"/utf8>>
                    end
                )}],
        State_view(State)
    ).

-file("src/lustre/stylish/input.gleam", 673).
-spec radio_helper(
    layout_type(),
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FVT)),
    radio_config(FVT, any())
) -> lustre@stylish@internal@model:element(FVT).
radio_helper(Layout, Attributes, Config) ->
    Radio_attrs = [case is_hidden_label(erlang:element(5, Config)) of
            true ->
                no_attribute;

            false ->
                lustre@stylish:spacing(5)
        end, {describe, live_polite}, {attr,
            lustre@attribute:attribute(<<"role"/utf8>>, <<"radiogroup"/utf8>>)}],
    Options_els = gleam@list:map(
        erlang:element(3, Config),
        fun(Opt) ->
            render_option(
                erlang:element(2, Config),
                erlang:element(4, Config),
                Opt
            )
        end
    ),
    Options_container = case Layout of
        row ->
            lustre@stylish:row(Attributes, Options_els);

        column ->
            lustre@stylish@internal@model:element(
                as_column,
                generic,
                Attributes,
                {unkeyed, Options_els}
            )
    end,
    apply_label(Radio_attrs, erlang:element(5, Config), Options_container).

-file("src/lustre/stylish/input.gleam", 643).
?DOC(" A radio button group (vertical layout).\n").
-spec radio(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FVF)),
    radio_config(FVF, any())
) -> lustre@stylish@internal@model:element(FVF).
radio(Attributes, Config) ->
    radio_helper(column, Attributes, Config).

-file("src/lustre/stylish/input.gleam", 651).
?DOC(" A radio button group (horizontal layout).\n").
-spec radio_row(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FVM)),
    radio_config(FVM, any())
) -> lustre@stylish@internal@model:element(FVM).
radio_row(Attributes, Config) ->
    radio_helper(row, Attributes, Config).

-file("src/lustre/stylish/input.gleam", 761).
-spec default_radio_option(
    lustre@stylish@internal@model:element(FWQ),
    option_state()
) -> lustre@stylish@internal@model:element(FWQ).
default_radio_option(Label, State) ->
    White = lustre@stylish:rgb(1.0, 1.0, 1.0),
    Selected_color = lustre@stylish:rgb(
        59.0 / 255.0,
        153.0 / 255.0,
        252.0 / 255.0
    ),
    lustre@stylish:row(
        [lustre@stylish:spacing(10), lustre@stylish:width(content)],
        [lustre@stylish:el(
                [lustre@stylish:width(lustre@stylish:px(14)),
                    lustre@stylish:height(lustre@stylish:px(14)),
                    lustre@stylish@background:color(White),
                    lustre@stylish@border:rounded(7),
                    lustre@stylish@border:width(case State of
                            selected ->
                                5;

                            _ ->
                                1
                        end),
                    lustre@stylish@border:color(case State of
                            selected ->
                                Selected_color;

                            _ ->
                                lustre@stylish:rgb(0.5, 0.5, 0.5)
                        end)],
                empty
            ),
            Label]
    ).

-file("src/lustre/stylish/input.gleam", 749).
?DOC(" Create a radio option with default styling\n").
-spec option(FWG, lustre@stylish@internal@model:element(FWH)) -> radio_option(FWG, FWH).
option(Value, Label) ->
    {radio_option,
        Value,
        fun(_capture) -> default_radio_option(Label, _capture) end}.

-file("src/lustre/stylish/input.gleam", 754).
?DOC(" Create a radio option with custom state rendering\n").
-spec option_with(
    FWL,
    fun((option_state()) -> lustre@stylish@internal@model:element(FWM))
) -> radio_option(FWL, FWM).
option_with(Value, View) ->
    {radio_option, Value, View}.
