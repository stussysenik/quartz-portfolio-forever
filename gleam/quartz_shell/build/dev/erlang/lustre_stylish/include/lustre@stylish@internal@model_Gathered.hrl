-record(gathered, {
    node :: lustre@stylish@internal@model:node_name(),
    attributes :: list(lustre@vdom@vattr:attribute(any())),
    styles :: list(lustre@stylish@internal@model:style()),
    children :: lustre@stylish@internal@model:nearby_children(any()),
    has :: integer()
}).
