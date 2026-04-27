-record(radio_option, {
    value :: any(),
    view :: fun((lustre@stylish@input:option_state()) -> lustre@stylish@internal@model:element(any()))
}).
