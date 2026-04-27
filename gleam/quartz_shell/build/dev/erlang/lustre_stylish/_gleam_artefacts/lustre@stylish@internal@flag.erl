-module(lustre@stylish@internal@flag).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre/stylish/internal/flag.gleam").
-export([value/1, present/2, add/2, merge/2, flag/1]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(false).

-file("src/lustre/stylish/internal/flag.gleam", 52).
?DOC(false).
-spec log_base_2(integer()) -> integer().
log_base_2(N) ->
    case N of
        0 ->
            0;

        _ ->
            Shifted = erlang:'bsr'(N, 1),
            case Shifted of
                0 ->
                    0;

                _ ->
                    1 + log_base_2(Shifted)
            end
    end.

-file("src/lustre/stylish/internal/flag.gleam", 26).
?DOC(false).
-spec value(integer()) -> integer().
value(Flag) ->
    log_base_2(Flag).

-file("src/lustre/stylish/internal/flag.gleam", 31).
?DOC(false).
-spec present(integer(), integer()) -> boolean().
present(Flag, Field) ->
    erlang:'band'(Flag, Field) =:= Flag.

-file("src/lustre/stylish/internal/flag.gleam", 36).
?DOC(false).
-spec add(integer(), integer()) -> integer().
add(Flag, Field) ->
    erlang:'bor'(Flag, Field).

-file("src/lustre/stylish/internal/flag.gleam", 41).
?DOC(false).
-spec merge(integer(), integer()) -> integer().
merge(Field1, Field2) ->
    erlang:'bor'(Field1, Field2).

-file("src/lustre/stylish/internal/flag.gleam", 47).
?DOC(false).
-spec flag(integer()) -> integer().
flag(I) ->
    erlang:'bsl'(1, I).
