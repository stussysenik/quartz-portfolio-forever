-record(slider_config, {
    on_change :: fun((float()) -> any()),
    label :: lustre@stylish@input:label(any()),
    min :: float(),
    max :: float(),
    value :: float(),
    thumb :: lustre@stylish@input:thumb(any()),
    step :: gleam@option:option(float())
}).
