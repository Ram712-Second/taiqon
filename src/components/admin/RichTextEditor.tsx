'use client'

import { useRef, useState } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Placeholder from '@tiptap/extension-placeholder'
import {
  Bold,
  ChevronDown,
  Code,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline,
  Undo2,
  X,
} from 'lucide-react'

type RichTextEditorProps = {
  initialContent?: string
  onChange?: (html: string) => void
  onUploadImage?: (file: File) => Promise<string | null>
  placeholder?: string
}

function countWords(text: string) {
  const trimmed = text.trim()
  return {
    words: trimmed ? trimmed.split(/\s+/).length : 0,
    chars: trimmed.replace(/\s+/g, '').length,
  }
}

function ToolbarButton({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string
  active?: boolean
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active || undefined}
      disabled={disabled}
      onClick={onClick}
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors disabled:pointer-events-none disabled:opacity-40 ${
        active
          ? 'bg-teal/10 text-teal-dark'
          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      {children}
    </button>
  )
}

function ToolbarDivider() {
  return <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-slate-200" />
}

export default function RichTextEditor({
  initialContent = '',
  onChange,
  onUploadImage,
  placeholder = 'Write your story…',
}: RichTextEditorProps) {
  const [linkOpen, setLinkOpen] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')
  const [uploading, setUploading] = useState(false)
  const [stats, setStats] = useState(() => countWords(initialContent.replace(/<[^>]+>/g, ' ')))
  const [, setVersion] = useState(0)

  const linkInputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: {
            class: 'rte-link',
            rel: 'noopener noreferrer',
            target: '_blank',
          },
        },
      }),
      Image.configure({ HTMLAttributes: { class: 'rte-image' } }),
      Placeholder.configure({ placeholder }),
    ],
    content: initialContent?.trim() ? initialContent : '<p></p>',
    editorProps: {
      attributes: {
        class: 'rte-content',
      },
    },
    onCreate: ({ editor }) => {
      onChangeRef.current?.(editor.getHTML())
      setStats(countWords(editor.getText()))
    },
    onUpdate: ({ editor }) => {
      onChangeRef.current?.(editor.getHTML())
      setStats(countWords(editor.getText()))
      setVersion((v) => v + 1)
    },
    onSelectionUpdate: () => setVersion((v) => v + 1),
  })

  function openLinkBar() {
    if (!editor) return
    const current = (editor.getAttributes('link').href as string | undefined) ?? ''
    setLinkUrl(current)
    setLinkOpen(true)
    window.setTimeout(() => linkInputRef.current?.focus(), 30)
  }

  function applyLink() {
    if (!editor) return
    const raw = linkUrl.trim()
    if (!raw) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      setLinkOpen(false)
      return
    }
    const href = /^(https?:|mailto:|tel:)/i.test(raw) ? raw : `https://${raw}`
    if (editor.state.selection.empty && !editor.isActive('link')) {
      editor
        .chain()
        .focus()
        .insertContent({ type: 'text', text: raw, marks: [{ type: 'link', attrs: { href } }] })
        .run()
    } else {
      editor.chain().focus().extendMarkRange('link').setLink({ href }).run()
    }
    setLinkOpen(false)
  }

  function removeLink() {
    editor?.chain().focus().extendMarkRange('link').unsetLink().run()
    setLinkOpen(false)
  }

  async function onPickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file || !editor || !onUploadImage) return
    setUploading(true)
    const url = await onUploadImage(file)
    setUploading(false)
    if (url) editor.chain().focus().setImage({ src: url }).run()
  }

  const blockType = editor?.isActive('heading', { level: 2 })
    ? 'h2'
    : editor?.isActive('heading', { level: 3 })
      ? 'h3'
      : 'p'

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[border-color,box-shadow] focus-within:border-teal/60 focus-within:shadow-[0_0_0_4px_rgba(15,157,140,0.08)]">
      {/* Sticky toolbar */}
      <div className="sticky top-0 z-20 rounded-t-xl border-b border-slate-200 bg-white/95 backdrop-blur">
        <div
          role="toolbar"
          aria-label="Formatting"
          className="flex flex-wrap items-center gap-0.5 px-2.5 py-2"
        >
          {/* Block type */}
          <div className="relative mr-1">
            <select
              aria-label="Text style"
              value={blockType}
              disabled={!editor}
              onChange={(e) => {
                if (!editor) return
                const value = e.target.value
                if (value === 'h2') editor.chain().focus().toggleHeading({ level: 2 }).run()
                else if (value === 'h3') editor.chain().focus().toggleHeading({ level: 3 }).run()
                else editor.chain().focus().setParagraph().run()
              }}
              className="h-8 cursor-pointer appearance-none rounded-lg border-0 bg-transparent pl-2.5 pr-7 text-[13px] font-medium text-slate-700 outline-none transition-colors hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-teal/40"
            >
              <option value="p">Paragraph</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
            </select>
            <ChevronDown
              size={14}
              strokeWidth={2}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>

          <ToolbarDivider />

          <ToolbarButton
            label="Bold (Ctrl+B)"
            active={editor?.isActive('bold')}
            onClick={() => editor?.chain().focus().toggleBold().run()}
          >
            <Bold size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Italic (Ctrl+I)"
            active={editor?.isActive('italic')}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
          >
            <Italic size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Underline (Ctrl+U)"
            active={editor?.isActive('underline')}
            onClick={() => editor?.chain().focus().toggleUnderline().run()}
          >
            <Underline size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Strikethrough"
            active={editor?.isActive('strike')}
            onClick={() => editor?.chain().focus().toggleStrike().run()}
          >
            <Strikethrough size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Inline code"
            active={editor?.isActive('code')}
            onClick={() => editor?.chain().focus().toggleCode().run()}
          >
            <Code size={16} strokeWidth={2} />
          </ToolbarButton>

          <ToolbarDivider />

          <ToolbarButton
            label="Bullet list"
            active={editor?.isActive('bulletList')}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          >
            <List size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Numbered list"
            active={editor?.isActive('orderedList')}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          >
            <ListOrdered size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Blockquote"
            active={editor?.isActive('blockquote')}
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
          >
            <Quote size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Divider"
            onClick={() => editor?.chain().focus().setHorizontalRule().run()}
          >
            <Minus size={16} strokeWidth={2} />
          </ToolbarButton>

          <ToolbarDivider />

          <ToolbarButton label="Add link" active={editor?.isActive('link') || linkOpen} onClick={openLinkBar}>
            <Link2 size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Upload image"
            disabled={uploading || !onUploadImage}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? (
              <Loader2 size={16} strokeWidth={2} className="animate-spin" />
            ) : (
              <ImagePlus size={16} strokeWidth={2} />
            )}
          </ToolbarButton>
          <ToolbarButton
            label="Clear formatting"
            onClick={() => editor?.chain().focus().unsetAllMarks().clearNodes().run()}
          >
            <RemoveFormatting size={16} strokeWidth={2} />
          </ToolbarButton>

          <ToolbarDivider />

          <ToolbarButton
            label="Undo (Ctrl+Z)"
            disabled={!editor?.can().undo()}
            onClick={() => editor?.chain().focus().undo().run()}
          >
            <Undo2 size={16} strokeWidth={2} />
          </ToolbarButton>
          <ToolbarButton
            label="Redo (Ctrl+Shift+Z)"
            disabled={!editor?.can().redo()}
            onClick={() => editor?.chain().focus().redo().run()}
          >
            <Redo2 size={16} strokeWidth={2} />
          </ToolbarButton>
        </div>

        {/* Inline link editor */}
        {linkOpen && (
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 bg-slate-50/80 px-3 py-2">
            <Link2 size={15} strokeWidth={2} className="shrink-0 text-slate-400" />
            <input
              ref={linkInputRef}
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  applyLink()
                }
                if (e.key === 'Escape') setLinkOpen(false)
              }}
              placeholder="https://example.com"
              className="h-8 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-[13px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
            <button
              type="button"
              onClick={applyLink}
              className="h-8 rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Apply
            </button>
            {editor?.isActive('link') && (
              <button
                type="button"
                onClick={removeLink}
                className="h-8 rounded-lg px-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200"
              >
                Remove
              </button>
            )}
            <button
              type="button"
              aria-label="Close link editor"
              onClick={() => setLinkOpen(false)}
              className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-700"
            >
              <X size={15} strokeWidth={2} />
            </button>
          </div>
        )}
      </div>

      {/* Editing canvas */}
      <EditorContent editor={editor} />

      {/* Footer meta */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-xl border-t border-slate-200 bg-white px-4 py-2.5 text-[11px] font-medium text-slate-400">
        <span>
          {stats.words} {stats.words === 1 ? 'word' : 'words'} · {stats.chars}{' '}
          {stats.chars === 1 ? 'character' : 'characters'}
        </span>
        <span className="hidden items-center gap-1.5 sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
          Headings · lists · links · images
        </span>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={onPickImage}
      />
    </div>
  )
}
