-record(checkbox_config, {
    on_change :: fun((boolean()) -> any()),
    icon :: fun((boolean()) -> lustre@stylish@internal@model:element(any())),
    checked :: boolean(),
    label :: lustre@stylish@input:label(any())
}).
