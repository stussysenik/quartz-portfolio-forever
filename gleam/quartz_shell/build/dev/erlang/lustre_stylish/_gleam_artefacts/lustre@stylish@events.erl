-module(lustre@stylish@events).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/events.gleam").
-export([on_click/1, on_double_click/1, on_mouse_down/1, on_mouse_up/1, on_mouse_enter/1, on_mouse_leave/1, on_mouse_move/1, on_focus/1, on_lose_focus/1]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " Event handlers for interactive elements.\n"
    "\n"
    " This module provides event handlers matching elm-ui's Element.Events API.\n"
    "\n"
    " ## Mouse Events\n"
    "\n"
    " - `on_click` - When the element is clicked\n"
    " - `on_double_click` - When the element is double-clicked\n"
    " - `on_mouse_down` - When a mouse button is pressed\n"
    " - `on_mouse_up` - When a mouse button is released\n"
    " - `on_mouse_enter` - When the mouse enters the element\n"
    " - `on_mouse_leave` - When the mouse leaves the element\n"
    " - `on_mouse_move` - When the mouse moves over the element\n"
    "\n"
    " ## Focus Events\n"
    "\n"
    " - `on_focus` - When the element receives focus\n"
    " - `on_lose_focus` - When the element loses focus\n"
).

-file("src/lustre/stylish/events.gleam", 26).
-spec succeed(FKB) -> gleam@dynamic@decode:decoder(FKB).
succeed(Value) ->
    gleam@dynamic@decode:success(Value).

-file("src/lustre/stylish/events.gleam", 42).
?DOC(
    " Fire a message when the element is clicked.\n"
    "\n"
    " ```gleam\n"
    " import lustre_stylish as el\n"
    " import lustre/stylish/events\n"
    " \n"
    " el.el([events.on_click(ButtonClicked)], el.text(\"Click me\"))\n"
    " ```\n"
).
-spec on_click(FKD) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKD).
on_click(Msg) ->
    {attr, lustre@event:on_click(Msg)}.

-file("src/lustre/stylish/events.gleam", 51).
?DOC(
    " Fire a message when the element is double-clicked.\n"
    "\n"
    " ```gleam\n"
    " el.el([events.on_double_click(ItemOpened)], list_item)\n"
    " ```\n"
).
-spec on_double_click(FKF) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKF).
on_double_click(Msg) ->
    {attr, lustre@event:on(<<"dblclick"/utf8>>, succeed(Msg))}.

-file("src/lustre/stylish/events.gleam", 60).
?DOC(
    " Fire a message when a mouse button is pressed on the element.\n"
    "\n"
    " ```gleam\n"
    " el.el([events.on_mouse_down(DragStarted)], draggable_element)\n"
    " ```\n"
).
-spec on_mouse_down(FKH) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKH).
on_mouse_down(Msg) ->
    {attr, lustre@event:on_mouse_down(Msg)}.

-file("src/lustre/stylish/events.gleam", 69).
?DOC(
    " Fire a message when a mouse button is released on the element.\n"
    "\n"
    " ```gleam\n"
    " el.el([events.on_mouse_up(DragEnded)], draggable_element)\n"
    " ```\n"
).
-spec on_mouse_up(FKJ) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKJ).
on_mouse_up(Msg) ->
    {attr, lustre@event:on_mouse_up(Msg)}.

-file("src/lustre/stylish/events.gleam", 78).
?DOC(
    " Fire a message when the mouse enters the element.\n"
    "\n"
    " ```gleam\n"
    " el.el([events.on_mouse_enter(HoverStarted)], hoverable_element)\n"
    " ```\n"
).
-spec on_mouse_enter(FKL) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKL).
on_mouse_enter(Msg) ->
    {attr, lustre@event:on(<<"mouseenter"/utf8>>, succeed(Msg))}.

-file("src/lustre/stylish/events.gleam", 87).
?DOC(
    " Fire a message when the mouse leaves the element.\n"
    "\n"
    " ```gleam\n"
    " el.el([events.on_mouse_leave(HoverEnded)], hoverable_element)\n"
    " ```\n"
).
-spec on_mouse_leave(FKN) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKN).
on_mouse_leave(Msg) ->
    {attr, lustre@event:on(<<"mouseleave"/utf8>>, succeed(Msg))}.

-file("src/lustre/stylish/events.gleam", 96).
?DOC(
    " Fire a message when the mouse moves over the element.\n"
    "\n"
    " ```gleam\n"
    " el.el([events.on_mouse_move(MouseMoved)], tracking_element)\n"
    " ```\n"
).
-spec on_mouse_move(FKP) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKP).
on_mouse_move(Msg) ->
    {attr, lustre@event:on(<<"mousemove"/utf8>>, succeed(Msg))}.

-file("src/lustre/stylish/events.gleam", 111).
?DOC(
    " Fire a message when the element receives focus.\n"
    "\n"
    " ```gleam\n"
    " import lustre/stylish/events\n"
    " \n"
    " el.el([events.on_focus(InputFocused)], input_element)\n"
    " ```\n"
).
-spec on_focus(FKR) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKR).
on_focus(Msg) ->
    {attr, lustre@event:on_focus(Msg)}.

-file("src/lustre/stylish/events.gleam", 123).
?DOC(
    " Fire a message when the element loses focus.\n"
    "\n"
    " Note: In elm-ui, this function is called `onLoseFocus`, but we use `on_lose_focus`\n"
    " to match Gleam naming conventions.\n"
    "\n"
    " ```gleam\n"
    " el.el([events.on_lose_focus(InputBlurred)], input_element)\n"
    " ```\n"
).
-spec on_lose_focus(FKT) -> lustre@stylish@internal@model:attribute(lustre@stylish@internal@model:aligned(), FKT).
on_lose_focus(Msg) ->
    {attr, lustre@event:on_blur(Msg)}.
