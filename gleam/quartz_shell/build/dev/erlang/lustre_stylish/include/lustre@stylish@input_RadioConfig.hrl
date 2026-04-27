-record(radio_config, {
    on_change :: fun((any()) -> any()),
    options :: list(lustre@stylish@input:radio_option(any(), any())),
    selected :: gleam@option:option(any()),
    label :: lustre@stylish@input:label(any())
}).
