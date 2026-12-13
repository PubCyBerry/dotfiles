import { View, div } from "gpui-kit";
import { h_flex, v_flex } from "gpui-base";
import { theme, run, props, closeOverlay, nextCommand, focused, checking } from "herdr";

export default class TuiPrefix extends View {
  init(_props, cx) {
    this.handle = cx.focus_handle();
    this.handle.focus();
    if (checking()) return;
    cx.spawn(async () => {
      const command = await nextCommand();
      if (command === "send-prefix") this.finish("ctrl-b");
      if (command === "powershell") this.finish("alt-p");
    });
  }

  finish(key) {
    if (this.done) return;
    this.done = true;
    const terminal = focused()?.terminal;
    closeOverlay(props().overlay);
    if (key === "alt-p") run("pane.split", {direction: "right", argv: ["pwsh"]});
    if (key === "ctrl-b" && terminal) run("terminal.send_key", {terminal, keys: "ctrl-b"});
  }

  render() {
    const t = theme();
    return v_flex().id("tui-prefix").track_focus(this.handle)
      .on_key_down((e, cx) => {
        cx.stop_propagation();
        this.finish(e.keystroke);
      })
      .size_full().justify_center().gap(7).px(16).bg(t.popover).text_size(13)
      .child(h_flex().gap(12)
        .child(div().font_semibold().text_color(t.accent).child("Alt+P"))
        .child(div().text_color(t.foreground).child("Open PowerShell in a right pane")))
      .child(div().text_size(12).text_color(t.muted).child("Ctrl+B  Send Ctrl+B       Esc  Cancel"));
  }
}
