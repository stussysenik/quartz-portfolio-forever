-record(multiline_config, {
    on_change :: fun((binary()) -> any()),
    text :: binary(),
    placeholder :: gleam@option:option(lustre@stylish@input:placeholder(any())),
    label :: lustre@stylish@input:label(any()),
    spellcheck :: boolean()
}).
