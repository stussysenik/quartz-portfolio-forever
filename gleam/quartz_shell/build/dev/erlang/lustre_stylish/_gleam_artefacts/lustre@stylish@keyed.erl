-module(lustre@stylish@keyed).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/keyed.gleam").
-export([el/2, row/2, column/2]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " Keyed layout elements for efficient list rendering.\n"
    "\n"
    " When rendering dynamic lists that can be reordered, added to, or removed from,\n"
    " using keyed elements helps the rendering engine efficiently update only what changed.\n"
    "\n"
    " Each child is associated with a unique string key. When the list changes, elements\n"
    " with matching keys are preserved and reused, avoiding unnecessary re-renders.\n"
    "\n"
    " ## When to Use Keys\n"
    "\n"
    " - User can delete items from a list\n"
    " - User can create new items in a list  \n"
    " - Lists can be sorted or reordered\n"
    " - List updates are frequent\n"
    "\n"
    " ## When NOT to Use Keys\n"
    "\n"
    " - Static lists that never change\n"
    " - Lists that only append new items\n"
    " - Small lists (< 10 items) that fully re-render quickly\n"
    "\n"
    " ## Example\n"
    "\n"
    " ```gleam\n"
    " import lustre/stylish as el\n"
    " import lustre/stylish/keyed\n"
    " import gleam/list\n"
    " \n"
    " pub fn todo_list(todos: List(Todo)) {\n"
    "   let keyed_todos = list.map(todos, fn(todo) {\n"
    "     #(todo.id, el.row([], [\n"
    "       el.text(todo.title),\n"
    "       delete_button(todo.id),\n"
    "     ]))\n"
    "   })\n"
    "   \n"
    "   keyed.column([], keyed_todos)\n"
    " }\n"
    " ```\n"
).

-file("src/lustre/stylish/keyed.gleam", 54).
?DOC(
    " A keyed element that wraps a single child.\n"
    "\n"
    " ```gleam\n"
    " keyed.el([], #(\"item-1\", child_element))\n"
    " ```\n"
).
-spec el(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), GNU)),
    {binary(), lustre@stylish@internal@model:element(GNU)}
) -> lustre@stylish@internal@model:element(GNU).
el(Attrs, Child) ->
    lustre@stylish@internal@model:element(
        as_el,
        lustre@stylish@internal@model:'div'(),
        lists:append(
            [[{width, content}, {height, content}, {class, 0, <<"e"/utf8>>}],
                Attrs]
        ),
        {keyed, [Child]}
    ).

-file("src/lustre/stylish/keyed.gleam", 83).
?DOC(
    " A keyed row that lays out children horizontally.\n"
    "\n"
    " ```gleam\n"
    " let items = [\n"
    "   #(\"a\", el.text(\"First\")),\n"
    "   #(\"b\", el.text(\"Second\")),\n"
    "   #(\"c\", el.text(\"Third\")),\n"
    " ]\n"
    " keyed.row([el.spacing(10)], items)\n"
    " ```\n"
).
-spec row(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), GNZ)),
    list({binary(), lustre@stylish@internal@model:element(GNZ)})
) -> lustre@stylish@internal@model:element(GNZ).
row(Attrs, Children) ->
    lustre@stylish@internal@model:element(
        as_row,
        lustre@stylish@internal@model:'div'(),
        lists:append(
            [[{width, content},
                    {height, content},
                    {class,
                        0,
                        <<<<(<<"cl"/utf8>>)/binary, " "/utf8>>/binary,
                            (<<"ccy"/utf8>>)/binary>>}],
                Attrs]
        ),
        {keyed, Children}
    ).

-file("src/lustre/stylish/keyed.gleam", 113).
?DOC(
    " A keyed column that lays out children vertically.\n"
    "\n"
    " ```gleam\n"
    " let items = list.index_map(todos, fn(todo, idx) {\n"
    "   #(int.to_string(idx), todo_view(todo))\n"
    " })\n"
    " keyed.column([el.spacing(5)], items)\n"
    " ```\n"
).
-spec column(
    list(lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), GOF)),
    list({binary(), lustre@stylish@internal@model:element(GOF)})
) -> lustre@stylish@internal@model:element(GOF).
column(Attrs, Children) ->
    lustre@stylish@internal@model:element(
        as_column,
        lustre@stylish@internal@model:'div'(),
        lists:append(
            [[{width, content},
                    {height, content},
                    {class,
                        0,
                        <<<<(<<"ct"/utf8>>)/binary, " "/utf8>>/binary,
                            (<<"cl"/utf8>>)/binary>>}],
                Attrs]
        ),
        {keyed, Children}
    ).
