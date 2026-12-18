"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

export function RichTextEditor({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const editor = useRef<HTMLDivElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const styleMenu = useRef<HTMLDivElement>(null);
  const savedSelection = useRef<Range | null>(null);
  const [uploading, setUploading] = useState(false);
  const [styleMenuOpen, setStyleMenuOpen] = useState(false);
  const [currentStyle, setCurrentStyle] = useState("Paragraph");

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (event.target instanceof Node && !styleMenu.current?.contains(event.target)) setStyleMenuOpen(false);
    }
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  // Keep the editable DOM alive while typing. Replacing innerHTML on every React
  // render drops the caret and can make subsequent formatting affect the wrong text.
  useLayoutEffect(() => {
    if (editor.current && editor.current.innerHTML !== value) editor.current.innerHTML = value;
  }, [value]);

  function saveSelection() {
    const surface = editor.current;
    const selection = window.getSelection();
    if (!surface || !selection?.rangeCount) return;
    const range = selection.getRangeAt(0);
    if (!surface.contains(range.commonAncestorContainer)) return;
    savedSelection.current = range.cloneRange();
    const blockFor = (node: Node) => {
      const element = node instanceof Element ? node : node.parentElement;
      return element?.closest("p, h2, h3, h4, blockquote, pre") || surface;
    };
    const startBlock = blockFor(range.startContainer);
    const endBlock = blockFor(range.endContainer);
    if (startBlock !== endBlock) {
      setCurrentStyle("Mixed styles");
      return;
    }
    const labels: Record<string, string> = { P: "Paragraph", H2: "Heading 2", H3: "Heading 3", H4: "Heading 4", BLOCKQUOTE: "Quote", PRE: "Code" };
    setCurrentStyle(labels[startBlock.tagName] || "Paragraph");
  }

  function restoreSelection() {
    const surface = editor.current;
    const range = savedSelection.current;
    if (!surface || !range || !surface.contains(range.commonAncestorContainer)) return false;
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    return Boolean(selection);
  }

  function emitChange() {
    const html = editor.current?.innerHTML || "";
    saveSelection();
    onChange(html);
  }

  function command(name: string, argument?: string) {
    editor.current?.focus();
    restoreSelection();
    document.execCommand(name, false, argument);
    if (name === "formatBlock" && argument && /^<h[234]>$/i.test(argument)) {
      const selection = window.getSelection();
      const node = selection?.anchorNode;
      const element = node instanceof Element ? node : node?.parentElement;
      const heading = element?.closest("h2, h3, h4") as HTMLElement | null;
      if (heading && editor.current?.contains(heading)) {
        heading.style.fontSize = { H2: "1.65rem", H3: "1.3rem", H4: "1.1rem" }[heading.tagName] || "";
      }
    }
    emitChange();
  }

  function addLink() {
    const href = window.prompt("Enter a secure HTTPS link");
    if (!href) return;
    try {
      const url = new URL(href);
      if (url.protocol !== "https:") throw new Error();
      command("createLink", url.toString());
    } catch {
      toast.error("Enter a valid HTTPS link.");
    }
  }

  async function insertImage(file?: File) {
    if (!file) return;
    saveSelection();
    setUploading(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/admin/blogs/upload", { method: "POST", body });
      const result = await response.json() as { message: string; data?: { url: string } };
      if (!response.ok || !result.data) throw new Error(result.message);
      editor.current?.focus();
      restoreSelection();
      document.execCommand("insertImage", false, result.data.url);
      emitChange();
      toast.success("Image inserted");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to upload image.");
    } finally {
      setUploading(false);
      if (imageInput.current) imageInput.current.value = "";
    }
  }

  const buttons: Array<[string, string, string?]> = [
    ["bold", "bold"], ["italic", "italic"], ["list-ul", "insertUnorderedList"], ["list-ol", "insertOrderedList"],
    ["quote-left", "formatBlock", "blockquote"], ["code", "formatBlock", "pre"], ["undo", "undo"], ["repeat", "redo"],
  ];

  return <div className="rich-editor">
    <div className="rich-editor-toolbar" role="toolbar" aria-label="Rich text formatting">
      <div className="rich-editor-style-picker" ref={styleMenu}>
        <button className="rich-editor-style-trigger" type="button" aria-haspopup="menu" aria-expanded={styleMenuOpen}
          onMouseDown={(event) => { saveSelection(); event.preventDefault(); }} onClick={() => setStyleMenuOpen((open) => !open)}>
          {currentStyle} <i className="fa fa-angle-down" aria-hidden="true" />
        </button>
        {styleMenuOpen && <div className="rich-editor-style-menu" role="menu" aria-label="Text style"
          onKeyDown={(event) => { if (event.key === "Escape") setStyleMenuOpen(false); }}>
          {[["Paragraph", "p"], ["Heading 2", "h2"], ["Heading 3", "h3"], ["Heading 4", "h4"]].map(([label, tag]) =>
            <button key={tag} type="button" role="menuitem" onMouseDown={(event) => { saveSelection(); event.preventDefault(); }}
              onClick={() => { command("formatBlock", `<${tag}>`); setStyleMenuOpen(false); }}>{label}</button>
          )}
        </div>}
      </div>
      <select className="rich-editor-font-size" aria-label="Font size" defaultValue="" onMouseDown={saveSelection}
        onChange={(event) => { const size = event.target.value; if (size) command("fontSize", size); event.target.value = ""; }}>
        <option value="" disabled>Font size</option>
        <option value="2">Small</option><option value="3">Normal</option><option value="4">Large</option>
        <option value="5">Extra large</option><option value="6">Huge</option>
      </select>
      {buttons.map(([icon, name, argument]) => <button key={`${name}-${argument || ""}`} type="button" aria-label={name} title={name}
        onMouseDown={(event) => { saveSelection(); event.preventDefault(); }} onClick={() => command(name, argument)}>
        <i className={`fa fa-${icon}`} />
      </button>)}
      <button type="button" aria-label="Add link" title="Add link" onMouseDown={(event) => { saveSelection(); event.preventDefault(); }} onClick={addLink}><i className="fa fa-link" /></button>
      <button type="button" aria-label="Insert image" title="Insert image" disabled={uploading} onMouseDown={saveSelection} onClick={() => imageInput.current?.click()}><i className={`fa fa-${uploading ? "spinner fa-spin" : "image"}`} /></button>
      <input ref={imageInput} hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => void insertImage(event.target.files?.[0])} />
    </div>
    <div ref={editor} className="rich-editor-surface" contentEditable role="textbox" aria-label="Blog article content" aria-multiline="true" suppressContentEditableWarning
      onMouseDown={() => setStyleMenuOpen(false)} onClick={() => setStyleMenuOpen(false)}
      onInput={emitChange} onKeyUp={saveSelection} onMouseUp={saveSelection} onBlur={saveSelection} />
  </div>;
}
