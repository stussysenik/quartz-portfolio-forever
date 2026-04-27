import lustre
import lustre/component
import lustre/effect
import lustre/stylish as el
import lustre/stylish/background
import lustre/stylish/border
import lustre/stylish/font

pub const name = "quartz-lustre-shell"

type Model {
  Model(kind: String, slug: String, title: String)
}

type Message {
  SetKind(String)
  SetSlug(String)
  SetTitle(String)
}

pub fn main() -> Nil {
  let assert Ok(_) = lustre.register(shell(), name)
  Nil
}

fn shell() {
  lustre.component(
    init: init,
    update: update,
    view: view,
    options: [
      component.adopt_styles(False),
      component.on_attribute_change("data-kind", fn(value) { Ok(SetKind(value)) }),
      component.on_attribute_change("data-slug", fn(value) { Ok(SetSlug(value)) }),
      component.on_attribute_change("data-title", fn(value) { Ok(SetTitle(value)) }),
    ],
  )
}

fn init(_) {
  #(Model(kind: "NOTE", slug: "", title: ""), effect.none())
}

fn update(model: Model, message: Message) {
  case message {
    SetKind(kind) -> #(Model(..model, kind: kind), effect.none())
    SetSlug(slug) -> #(Model(..model, slug: slug), effect.none())
    SetTitle(title) -> #(Model(..model, title: title), effect.none())
  }
}

fn view(model: Model) {
  el.layout([], shell_view(model))
}

fn shell_view(model: Model) {
  el.el(
    [
      el.width(el.fill),
      el.padding_each(0, 0, 12, 0),
      border.width_each(border.WidthEachConfig(top: 0, right: 0, bottom: 1, left: 0)),
      border.solid,
      border.color(ink_soft()),
      background.color(paper()),
      font.family([font.typeface("Inter"), font.sans_serif]),
    ],
    el.column([el.width(el.fill), el.spacing(6)], [
      el.row([el.width(el.fill), el.spacing(10)], [
        micro_label(model.kind),
        el.el([el.align_right], micro_label("QUARTZ x LUSTRE")),
      ]),
      main_line(model),
    ]),
  )
}

fn main_line(model: Model) {
  let lead = case model.slug {
    "" -> "portfolio system"
    _ -> model.slug
  }

  let detail = case model.title {
    "" -> "default layout restored"
    _ -> model.title
  }

  el.row([el.width(el.fill), el.spacing(10)], [
    el.el(
      [
        font.size(15),
        font.bold,
        font.color(ink()),
      ],
      el.text(lead),
    ),
    el.el(
      [
        el.align_right,
        font.size(13),
        font.color(ink_muted()),
      ],
      el.text(detail),
    ),
  ])
}

fn micro_label(copy: String) {
  el.el(
    [
      font.size(11),
      font.medium,
      font.letter_spacing(1.0),
      font.color(ink_muted()),
    ],
    el.text(copy),
  )
}

fn paper() {
  el.rgb255(247, 246, 241)
}

fn ink() {
  el.rgb255(17, 17, 17)
}

fn ink_muted() {
  el.rgb255(94, 91, 84)
}

fn ink_soft() {
  el.rgba255(17, 17, 17, 0.28)
}
