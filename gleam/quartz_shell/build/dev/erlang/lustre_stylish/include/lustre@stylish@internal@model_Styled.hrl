-record(styled, {
    styles :: list(lustre@stylish@internal@model:style()),
    html :: fun((lustre@stylish@internal@model:embed_style(), lustre@stylish@internal@model:layout_context()) -> lustre@vdom@vnode:element(any()))
}).
