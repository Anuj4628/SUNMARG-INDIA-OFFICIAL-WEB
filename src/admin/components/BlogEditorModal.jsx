import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  Loader2,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { BlogContentRenderer } from '@/components/blog/BlogContentRenderer';
import { phpCmsApi } from '@/services/phpCmsApi';

const BLOCK_TYPES = [
  { value: 'paragraph', label: 'Paragraph' },
  { value: 'subheading', label: 'H3 Heading' },
  { value: 'list', label: 'Bullet List' },
  { value: 'orderedList', label: 'Numbered List' },
  { value: 'image', label: 'Image' },
  { value: 'quote', label: 'Quote' },
  { value: 'link', label: 'Hyperlink' },
];

function slugify(text = '') {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function convertBlock(block, nextType) {
  const lines = Array.isArray(block.items)
    ? block.items
    : block.text
      ? block.text.split('\n').filter(Boolean)
      : [];

  if (nextType === 'paragraph' || nextType === 'subheading' || nextType === 'quote') {
    return { type: nextType, text: block.text || lines.join('\n') };
  }
  if (nextType === 'image') {
    return { type: 'image', src: block.src || '', alt: block.alt || '', caption: block.caption || '' };
  }
  if (nextType === 'link') {
    return { type: 'link', label: block.label || block.text || '', url: block.url || 'https://' };
  }
  return { type: nextType, items: lines.length ? lines : [''] };
}

export function BlogEditorModal({
  initialBlog,
  categories,
  onClose,
  onSaved,
  onError,
}) {
  const [tab, setTab] = useState('basic');
  const [slugTouched, setSlugTouched] = useState(Boolean(initialBlog?.id));
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const c = initialBlog?.content || {};
  const [form, setForm] = useState({
    id: initialBlog?.id || null,
    title: initialBlog?.title || '',
    slug: initialBlog?.slug || '',
    excerpt: initialBlog?.excerpt || '',
    featured_image: initialBlog?.featured_image || '',
    featured_image_alt: initialBlog?.featured_image_alt || '',
    category_id: initialBlog?.category_id || categories[0]?.id || '',
    author: initialBlog?.author || 'Sunmarg India Editorial Team',
    published_at: initialBlog?.published_at
      ? String(initialBlog.published_at).slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    reading_time: initialBlog?.reading_time || 5,
    intro: c.intro || '',
    sections: Array.isArray(c.sections)
      ? c.sections
      : [{ heading: '', blocks: [{ type: 'paragraph', text: '' }] }],
    conclusion: c.conclusion || '',
    faqs: Array.isArray(c.faqs) ? c.faqs : [],
    internalLinks: Array.isArray(c.internalLinks) ? c.internalLinks : [],
    references: Array.isArray(c.references) ? c.references : [],
    relatedSlugs: Array.isArray(c.relatedSlugs) ? c.relatedSlugs : [],
    seo_title: initialBlog?.seo_title || '',
    seo_description: initialBlog?.seo_description || '',
    focus_keyword: initialBlog?.focus_keyword || '',
    tagsText: Array.isArray(initialBlog?.tags) ? initialBlog.tags.join(', ') : '',
  });

  const handleImageUpload = async (e, onUrlReady) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const res = await phpCmsApi.uploadBlogImage(file);
      onUrlReady(res.url);
    } catch (err) {
      onError(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const updateSection = (sIdx, updater) => {
    setForm((prev) => {
      const next = [...prev.sections];
      next[sIdx] = updater(next[sIdx]);
      return { ...prev, sections: next };
    });
  };

  const moveSection = (sIdx, dir) => {
    const target = sIdx + dir;
    if (target < 0 || target >= form.sections.length) return;
    setForm((prev) => {
      const next = [...prev.sections];
      const [item] = next.splice(sIdx, 1);
      next.splice(target, 0, item);
      return { ...prev, sections: next };
    });
  };

  const handleSave = async (status) => {
    const cleanTitle = form.title.trim();
    const cleanSlug = slugify(form.slug || cleanTitle);
    if (!cleanTitle || !cleanSlug) {
      onError('Blog title and URL slug are required.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        id: form.id,
        title: cleanTitle,
        slug: cleanSlug,
        excerpt: form.excerpt.trim(),
        featured_image: form.featured_image.trim(),
        featured_image_alt: form.featured_image_alt.trim() || cleanTitle,
        category_id: form.category_id ? Number(form.category_id) : null,
        author: form.author.trim() || 'Sunmarg India Editorial Team',
        published_at: form.published_at ? `${form.published_at} 00:00:00` : null,
        reading_time: Number(form.reading_time) || 5,
        status,
        seo_title: form.seo_title.trim() || cleanTitle,
        seo_description: form.seo_description.trim() || form.excerpt.trim(),
        focus_keyword: form.focus_keyword.trim(),
        tags: form.tagsText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        content: {
          intro: form.intro.trim(),
          sections: form.sections.filter((s) => s.heading.trim() || (s.blocks || []).length > 0),
          conclusion: form.conclusion.trim(),
          faqs: form.faqs.filter((f) => f.question.trim() && f.answer.trim()),
          internalLinks: form.internalLinks,
          references: form.references,
          relatedSlugs: form.relatedSlugs,
        },
      };

      if (form.id) {
        await phpCmsApi.updateBlog(payload);
      } else {
        await phpCmsApi.createBlog(payload);
      }

      onSaved(status === 'published' ? 'Blog published.' : 'Draft saved.');
      onClose();
    } catch (err) {
      onError(err.message || 'Failed to save blog.');
    } finally {
      setSaving(false);
    }
  };

  const previewArticle = {
    intro: form.intro,
    sections: form.sections,
    conclusion: form.conclusion,
    faqs: form.faqs,
    internalLinks: form.internalLinks,
    references: form.references,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5"
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-[#062E14]">
            {form.id ? 'Edit Blog Article' : 'Add New Blog'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 px-6 py-2.5 text-xs font-bold">
          {[
            { id: 'basic', label: 'Basic Details' },
            { id: 'content', label: 'Content & FAQs' },
            { id: 'seo', label: 'SEO & Tags' },
            { id: 'preview', label: 'Preview' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 ${
                tab === t.id ? 'bg-[#0A5424] text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              {t.id === 'preview' && <Eye className="h-3.5 w-3.5" />}
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'basic' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Blog Title *</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((p) => ({
                        ...p,
                        title: val,
                        slug: slugTouched ? p.slug : slugify(val),
                      }));
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">URL Slug *</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setForm((p) => ({ ...p, slug: slugify(e.target.value) }));
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Short Description</label>
                <textarea
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Category</label>
                  <select
                    value={form.category_id}
                    onChange={(e) => setForm((p) => ({ ...p, category_id: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">Author</label>
                  <input
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">Published Date</label>
                  <input
                    type="date"
                    value={form.published_at}
                    onChange={(e) => setForm((p) => ({ ...p, published_at: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Reading Time (min)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.reading_time}
                    onChange={(e) => setForm((p) => ({ ...p, reading_time: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <label className="block text-xs font-bold text-slate-700">Featured Image</label>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700">
                    {uploading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5 text-[#0A5424]" />
                    )}
                    Upload Image (JPG/PNG/WebP)
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) =>
                        handleImageUpload(e, (url) =>
                          setForm((p) => ({ ...p, featured_image: url }))
                        )
                      }
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={form.featured_image}
                    onChange={(e) => setForm((p) => ({ ...p, featured_image: e.target.value }))}
                    placeholder="Image URL (/uploads/blogs/...)"
                    className="min-w-[220px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                  />
                </div>
                {form.featured_image && (
                  <img
                    src={form.featured_image}
                    alt="Preview"
                    className="mt-3 max-h-44 rounded-lg border border-slate-200 object-cover"
                  />
                )}
                <input
                  type="text"
                  value={form.featured_image_alt}
                  onChange={(e) => setForm((p) => ({ ...p, featured_image_alt: e.target.value }))}
                  placeholder="Image alt text"
                  className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
            </div>
          )}

          {tab === 'content' && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-700">Introduction</label>
                <textarea
                  rows={3}
                  value={form.intro}
                  onChange={(e) => setForm((p) => ({ ...p, intro: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase">
                    Sections (H2 + Content Blocks)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        sections: [
                          ...p.sections,
                          { heading: '', blocks: [{ type: 'paragraph', text: '' }] },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0A5424] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add H2 Section
                  </button>
                </div>

                {form.sections.map((sec, sIdx) => (
                  <div
                    key={sIdx}
                    className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={sec.heading}
                        onChange={(e) =>
                          updateSection(sIdx, (cur) => ({ ...cur, heading: e.target.value }))
                        }
                        placeholder={`H2 Heading ${sIdx + 1}`}
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
                      />
                      <button
                        type="button"
                        onClick={() => moveSection(sIdx, -1)}
                        className="rounded border border-slate-200 bg-white p-2 text-slate-600"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSection(sIdx, 1)}
                        className="rounded border border-slate-200 bg-white p-2 text-slate-600"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((p) => ({
                            ...p,
                            sections: p.sections.filter((_, i) => i !== sIdx),
                          }))
                        }
                        className="rounded border border-red-200 bg-white p-2 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2.5 pl-2">
                      {(sec.blocks || []).map((blk, bIdx) => (
                        <div
                          key={bIdx}
                          className="space-y-2 rounded-lg border border-slate-200 bg-white p-3"
                        >
                          <div className="flex items-center justify-between">
                            <select
                              value={blk.type}
                              onChange={(e) =>
                                updateSection(sIdx, (cur) => {
                                  const blocks = [...cur.blocks];
                                  blocks[bIdx] = convertBlock(blk, e.target.value);
                                  return { ...cur, blocks };
                                })
                              }
                              className="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold"
                            >
                              {BLOCK_TYPES.map((bt) => (
                                <option key={bt.value} value={bt.value}>
                                  {bt.label}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() =>
                                updateSection(sIdx, (cur) => ({
                                  ...cur,
                                  blocks: cur.blocks.filter((_, i) => i !== bIdx),
                                }))
                              }
                              className="text-xs font-semibold text-red-600"
                            >
                              Remove
                            </button>
                          </div>

                          {(blk.type === 'paragraph' ||
                            blk.type === 'subheading' ||
                            blk.type === 'quote') && (
                            <textarea
                              rows={blk.type === 'subheading' ? 1 : 3}
                              value={blk.text || ''}
                              onChange={(e) =>
                                updateSection(sIdx, (cur) => {
                                  const blocks = [...cur.blocks];
                                  blocks[bIdx] = { ...blk, text: e.target.value };
                                  return { ...cur, blocks };
                                })
                              }
                              placeholder={`Enter ${blk.type} text...`}
                              className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
                            />
                          )}

                          {(blk.type === 'list' || blk.type === 'orderedList') && (
                            <textarea
                              rows={3}
                              value={(blk.items || []).join('\n')}
                              onChange={(e) =>
                                updateSection(sIdx, (cur) => {
                                  const blocks = [...cur.blocks];
                                  blocks[bIdx] = { ...blk, items: e.target.value.split('\n') };
                                  return { ...cur, blocks };
                                })
                              }
                              placeholder="One list item per line..."
                              className="w-full rounded border border-slate-300 px-3 py-2 text-sm"
                            />
                          )}

                          {blk.type === 'image' && (
                            <div className="space-y-2 text-xs">
                              <div className="flex flex-wrap items-center gap-2">
                                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 px-3 py-1.5 font-bold">
                                  <Upload className="h-3.5 w-3.5 text-[#0A5424]" />
                                  Upload
                                  <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(e) =>
                                      handleImageUpload(e, (url) =>
                                        updateSection(sIdx, (cur) => {
                                          const blocks = [...cur.blocks];
                                          blocks[bIdx] = { ...blk, src: url };
                                          return { ...cur, blocks };
                                        })
                                      )
                                    }
                                    className="hidden"
                                  />
                                </label>
                                <input
                                  type="text"
                                  value={blk.src || ''}
                                  onChange={(e) =>
                                    updateSection(sIdx, (cur) => {
                                      const blocks = [...cur.blocks];
                                      blocks[bIdx] = { ...blk, src: e.target.value };
                                      return { ...cur, blocks };
                                    })
                                  }
                                  placeholder="Image URL"
                                  className="flex-1 rounded border border-slate-300 px-2.5 py-1.5"
                                />
                              </div>
                              <input
                                type="text"
                                value={blk.caption || ''}
                                onChange={(e) =>
                                  updateSection(sIdx, (cur) => {
                                    const blocks = [...cur.blocks];
                                    blocks[bIdx] = { ...blk, caption: e.target.value };
                                    return { ...cur, blocks };
                                  })
                                }
                                placeholder="Image caption (optional)"
                                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                              />
                            </div>
                          )}

                          {blk.type === 'link' && (
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              <input
                                type="text"
                                value={blk.label || ''}
                                onChange={(e) =>
                                  updateSection(sIdx, (cur) => {
                                    const blocks = [...cur.blocks];
                                    blocks[bIdx] = { ...blk, label: e.target.value };
                                    return { ...cur, blocks };
                                  })
                                }
                                placeholder="Link text"
                                className="rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                              />
                              <input
                                type="text"
                                value={blk.url || ''}
                                onChange={(e) =>
                                  updateSection(sIdx, (cur) => {
                                    const blocks = [...cur.blocks];
                                    blocks[bIdx] = { ...blk, url: e.target.value };
                                    return { ...cur, blocks };
                                  })
                                }
                                placeholder="https://... or /services/..."
                                className="rounded border border-slate-300 px-2.5 py-1.5 font-mono text-xs"
                              />
                            </div>
                          )}
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() =>
                          updateSection(sIdx, (cur) => ({
                            ...cur,
                            blocks: [...(cur.blocks || []), { type: 'paragraph', text: '' }],
                          }))
                        }
                        className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                      >
                        <Plus className="h-3 w-3" />
                        Add Block
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Conclusion</label>
                <textarea
                  rows={2}
                  value={form.conclusion}
                  onChange={(e) => setForm((p) => ({ ...p, conclusion: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              {/* FAQs */}
              <div className="space-y-2 border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase">FAQs</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        faqs: [...p.faqs, { question: '', answer: '' }],
                      }))
                    }
                    className="text-xs font-bold text-[#0A5424]"
                  >
                    + Add FAQ
                  </button>
                </div>
                {form.faqs.map((faq, idx) => (
                  <div key={idx} className="grid grid-cols-1 gap-2 rounded border border-slate-200 p-2.5 sm:grid-cols-12">
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) =>
                        setForm((p) => {
                          const faqs = [...p.faqs];
                          faqs[idx] = { ...faq, question: e.target.value };
                          return { ...p, faqs };
                        })
                      }
                      placeholder="Question"
                      className="rounded border border-slate-300 px-2.5 py-1.5 text-xs sm:col-span-5"
                    />
                    <input
                      type="text"
                      value={faq.answer}
                      onChange={(e) =>
                        setForm((p) => {
                          const faqs = [...p.faqs];
                          faqs[idx] = { ...faq, answer: e.target.value };
                          return { ...p, faqs };
                        })
                      }
                      placeholder="Answer"
                      className="rounded border border-slate-300 px-2.5 py-1.5 text-xs sm:col-span-6"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          faqs: p.faqs.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-xs font-semibold text-red-600 sm:col-span-1"
                    >
                      Del
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'seo' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <label>SEO Title</label>
                  <span className="text-slate-500">{form.seo_title.length} / 60 chars</span>
                </div>
                <input
                  type="text"
                  value={form.seo_title}
                  onChange={(e) => setForm((p) => ({ ...p, seo_title: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <label>SEO Description</label>
                  <span className="text-slate-500">{form.seo_description.length} / 155 chars</span>
                </div>
                <textarea
                  rows={3}
                  value={form.seo_description}
                  onChange={(e) => setForm((p) => ({ ...p, seo_description: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Focus Keyword</label>
                  <input
                    type="text"
                    value={form.focus_keyword}
                    onChange={(e) => setForm((p) => ({ ...p, focus_keyword: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.tagsText}
                    onChange={(e) => setForm((p) => ({ ...p, tagsText: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {tab === 'preview' && (
            <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-[#FAF9F5] p-6 sm:p-8">
              <h1 className="font-display text-2xl font-extrabold text-[#062E14] sm:text-3xl">
                {form.title || 'Untitled Article'}
              </h1>
              {form.featured_image && (
                <img
                  src={form.featured_image}
                  alt={form.featured_image_alt || form.title}
                  className="my-5 aspect-video w-full rounded-xl object-cover"
                />
              )}
              <BlogContentRenderer article={previewArticle} />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700"
          >
            Cancel
          </button>
          <div className="flex gap-2.5">
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('draft')}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 disabled:opacity-60"
            >
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('published')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5424] px-5 py-2 text-xs font-bold text-white hover:bg-[#063A18] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Publish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
