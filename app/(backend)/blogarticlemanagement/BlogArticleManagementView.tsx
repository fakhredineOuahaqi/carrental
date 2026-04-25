'use client'

import React from 'react';
import { 
  Plus, 
  Search, 
  RefreshCcw, 
  ChevronLeft, 
  Eye, 
  Trash2, 
  Edit3, 
  Clock, 
  Calendar, 
  Tag, 
  Layout, 
  FileText, 
  ChevronRight,
  Save,
  Send,
  X
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import EditableImg from '@/@base/EditableImg';
import type { BlogArticleManagementState, BlogArticleManagementHandlers } from '@/backend/hooks/useBlogArticleManagement';

interface Props {
  state: BlogArticleManagementState;
  handlers: BlogArticleManagementHandlers;
}

export const BlogArticleManagementView = ({ state, handlers }: Props) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {state.isComposerMode ? (
        <ComposerView state={state} handlers={handlers} />
      ) : (
        <RosterView state={state} handlers={handlers} />
      )}
    </div>
  );
};

/**
 * 1. ROSTER VIEW (List Interface)
 */
const RosterView = ({ state, handlers }: Props) => {
  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="w-full border-b border-border bg-card/50" data-controller-name="Global Header">
        <div className="container mx-auto px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span>Dashboard</span>
                <ChevronRight className="w-4 h-4" />
                <span className="text-primary font-medium">Blog Articles</span>
              </nav>
              <h1 className="text-4xl font-display font-semibold tracking-tight">Article Management</h1>
              <p className="text-muted-foreground text-sm">Curate and manage your premium editorial content</p>
            </div>
            <Button 
              size="lg" 
              onClick={handlers.handleComposeNew}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-header px-8 h-12 rounded-md shadow-xs transition-all active:scale-95"
            >
              <Plus className="w-4 h-4 mr-2" />
              Compose New Article
            </Button>
          </div>

          {/* Quick Insights */}
          {state.stats && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <InsightCard label="Total Articles" value={state.stats.stats_total} icon={<FileText className="w-5 h-5" />} />
              <InsightCard label="Published" value={state.stats.stats_published} icon={<Send className="w-5 h-5" />} />
              <InsightCard label="Drafts" value={state.stats.stats_drafts} icon={<Edit3 className="w-5 h-5" />} />
            </div>
          )}
        </div>
      </section>

      {/* Toolbar Section */}
      <section className="w-full bg-background" data-controller-name="Command Toolbar">
        <div className="container mx-auto px-8 pt-8">
          <div className="flex flex-wrap items-center gap-4 bg-card p-4 rounded-lg border border-border shadow-sm">
            <div className="flex-1 min-w-[280px]">
              <Input 
                className="h-10 bg-input border-border focus:ring-primary/50 px-4"
                placeholder="Search Title or Slug..." 
                value={state.searchDraft} 
                onChange={(e) => handlers.setSearchDraft(e.target.value)} 
                onKeyDown={(e) => e.key === 'Enter' && handlers.handleSearchSubmit()}
              />
            </div>
            
            <Select value={state.spCategory || 'ALL'} onValueChange={handlers.handleCategoryFilterChange}>
              <SelectTrigger className="w-[180px] h-10 bg-input border-border">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent className="rounded-sm">
                <SelectItem value="ALL">All Categories</SelectItem>
                {Object.entries(state.CATEGORY_LABELS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={state.spStatus || 'ALL'} onValueChange={handlers.handleStatusFilterChange}>
              <SelectTrigger className="w-[160px] h-10 bg-input border-border">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent className="rounded-sm">
                <SelectItem value="ALL">All Status</SelectItem>
                {Object.entries(state.STATUS_LABELS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <Button 
                onClick={handlers.handleSearchSubmit}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6"
              >
                Search
              </Button>
              <Button 
                variant="outline" 
                onClick={handlers.clearSearch}
                className="h-10 px-4 border-border hover:bg-accent hover:text-accent-foreground"
              >
                <RefreshCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid/Table Section */}
      <section className="w-full bg-background" data-controller-name="Article Roster Grid">
        <div className="container mx-auto px-8 py-8">
          <div className="rounded-lg border border-border bg-card overflow-hidden shadow-md">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow className="hover:bg-transparent border-border">
                  <TableHead className="w-[100px] font-header py-4">Media</TableHead>
                  <TableHead className="font-header">Article Identity</TableHead>
                  <TableHead className="font-header">Taxonomy</TableHead>
                  <TableHead className="font-header">Engagement</TableHead>
                  <TableHead className="font-header">Status</TableHead>
                  <TableHead className="font-header">Timeline</TableHead>
                  <TableHead className="text-right font-header">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {state.loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-48 text-center text-muted-foreground italic">
                      Loading luxury archives...
                    </TableCell>
                  </TableRow>
                ) : state.list.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-48 text-center text-muted-foreground italic">
                      No articles match your selection.
                    </TableCell>
                  </TableRow>
                ) : (
                  state.list.map(item => (
                    <TableRow key={item.article_id} className="group hover:bg-accent/50 transition-colors border-border">
                      <TableCell className="py-4">
                        <div className="w-16 h-12 rounded-md overflow-hidden bg-muted border border-border">
                          <EditableImg 
                            propKey={`article-thumb-${item.article_id}`}
                            keywords={item.article_featuredImageUrl || 'blog cover art'}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                            {item.article_title}
                          </span>
                          <span className="text-xs text-muted-foreground font-mono">/{item.article_slug}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-medium bg-muted/30 border-primary/20 text-primary-foreground/90">
                          {state.CATEGORY_LABELS[item.article_category]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-3.5 h-3.5 mr-1.5 opacity-60" />
                          {item.article_estimatedReadTime} min
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${item.article_status === 'PUBLISHED' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]'}`} />
                          <span className="text-xs font-semibold tracking-wide uppercase">
                            {state.STATUS_LABELS[item.article_status]}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-3.5 h-3.5 mr-1.5 opacity-60" />
                          {item.article_publishDate 
                            ? new Date(item.article_publishDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) 
                            : 'Unscheduled'}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary" onClick={() => handlers.navigateToEdit(item.article_id)}>
                            <Edit3 className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary" onClick={() => handlers.openPreview(item.article_slug)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive" onClick={() => handlers.setDeleteTargetId(item.article_id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {state.total > 0 && (
            <div className="mt-8 flex items-center justify-between bg-card p-4 rounded-lg border border-border">
              <span className="text-sm text-muted-foreground">
                Showing <span className="font-medium text-foreground">{(state.page - 1) * state.pageSize + 1}</span> to <span className="font-medium text-foreground">{Math.min(state.page * state.pageSize, state.total)}</span> of <span className="font-medium text-foreground">{state.total}</span> entries
              </span>
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  disabled={state.page <= 1} 
                  onClick={() => handlers.setPage(state.page - 1)}
                  className="h-9 px-4 border-border"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                <div className="flex items-center justify-center h-9 px-4 rounded bg-muted/50 border border-border text-sm font-medium">
                  Page {state.page}
                </div>
                <Button 
                  variant="outline" 
                  disabled={state.page * state.pageSize >= state.total} 
                  onClick={() => handlers.setPage(state.page + 1)}
                  className="h-9 px-4 border-border"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Delete Confirmation Dialog */}
      <Dialog open={state.deleteTargetId !== null} onOpenChange={(open) => !open && handlers.setDeleteTargetId(null)}>
        <DialogContent className="sm:max-w-[425px] bg-card border-border h-auto overflow-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display font-semibold">Confirm Deletion</DialogTitle>
            <DialogDescription className="text-muted-foreground pt-2">
              This will permanently remove the article from your repository. This action is irreversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6 gap-2">
            <Button variant="ghost" onClick={() => handlers.setDeleteTargetId(null)} className="flex-1 border-border">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handlers.triggerDelete} className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Permanently Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

/**
 * 2. COMPOSER VIEW (Edit/Add Interface)
 */
const ComposerView = ({ state, handlers }: Props) => {
  if (state.composerLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-muted-foreground font-medium animate-pulse">Initializing Composer Canvas...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Sticky Composer Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-sm shadow-sm" data-controller-name="Composer Sticky Header">
        <div className="container mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button 
              variant="ghost" 
              onClick={handlers.navigateBack}
              className="group hover:bg-transparent px-0 text-muted-foreground hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
              Back to Roster
            </Button>
            <Separator orientation="vertical" className="h-8 border-border" />
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Workspace</span>
              <h2 className="text-xl font-header font-bold text-foreground">
                {state.articleId === 'new' ? 'Create New Masterpiece' : 'Refining Article'}
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="h-10 px-4 border-border hover:bg-accent">
              <Eye className="w-4 h-4 mr-2" /> Preview
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handlers.pushToServer('DRAFT')} 
              disabled={state.saving}
              className="h-10 px-4 border-border hover:bg-primary/10 hover:text-primary"
            >
              <Save className="w-4 h-4 mr-2" /> Save as Draft
            </Button>
            <Button 
              size="sm"
              onClick={() => handlers.pushToServer('PUBLISHED')} 
              disabled={state.saving}
              className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-header shadow-xs"
            >
              <Send className="w-4 h-4 mr-2" /> 
              {state.saving ? 'Processing...' : 'Publish Article'}
            </Button>
          </div>
        </div>
      </header>

      {/* Workspace Grid */}
      <section className="w-full bg-background" data-controller-name="Composer Workspace">
        <div className="container mx-auto px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Main Canvas (Left) */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Cover Media Block */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-lg font-header font-semibold">Featured Media</label>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">Asset URL</span>
                </div>
                <div className="group relative w-full h-[400px] rounded-xl overflow-hidden bg-accent/30 border border-border">
                  {state.formFields.article_featuredImageUrl ? (
                    <EditableImg 
                      propKey="composer-cover"
                      keywords={state.formFields.article_featuredImageUrl}
                      needLargeImage={true}
                      description="Featured article cover image"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground gap-4">
                      <Layout className="w-16 h-16 opacity-10" />
                      <p className="text-sm italic">Input image URL below to preview cover asset</p>
                    </div>
                  )}
                  <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                    <Input 
                      className="bg-card/80 border-border/50 text-foreground placeholder:text-muted-foreground/60 focus:bg-card h-11 px-4"
                      placeholder="Paste cover image URL (https://...)"
                      value={state.formFields.article_featuredImageUrl}
                      onChange={(e) => handlers.handleFormFieldChange('article_featuredImageUrl', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Identity Block */}
              <div className="space-y-4">
                <label className="text-sm font-header font-bold uppercase tracking-widest text-primary/80">Article Headline</label>
                <Input 
                  className="text-4xl md:text-5xl font-display font-bold bg-transparent border-none focus:ring-0 px-0 h-auto placeholder:text-muted-foreground/20 leading-tight"
                  placeholder="The Silent Evolution of Electric Speed..."
                  value={state.formFields.article_title}
                  onChange={(e) => handlers.handleFormFieldChange('article_title', e.target.value)}
                />
              </div>

              {/* Excerpt Block */}
              <div className="space-y-4">
                <label className="text-sm font-header font-bold uppercase tracking-widest text-primary/80">Editorial Excerpt</label>
                <Textarea 
                  className="bg-card border-border min-h-[120px] text-lg text-muted-foreground leading-relaxed focus:ring-primary/30 p-6 rounded-lg"
                  placeholder="Craft a captivating hook for your readers..."
                  value={state.formFields.article_excerpt}
                  onChange={(e) => handlers.handleFormFieldChange('article_excerpt', e.target.value)}
                />
              </div>

              {/* Rich Text Canvas */}
              <div className="space-y-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-header font-bold uppercase tracking-widest text-primary/80">Content Canvas</label>
                  <div className="flex gap-2">
                    <BlockAction icon={<FileText className="w-3.5 h-3.5" />} label="Heading" onClick={() => handlers.handleAddBlock('heading')} />
                    <BlockAction icon={<Layout className="w-3.5 h-3.5" />} label="Paragraph" onClick={() => handlers.handleAddBlock('paragraph')} />
                    <BlockAction icon={<Plus className="w-3.5 h-3.5" />} label="List" onClick={() => handlers.handleAddBlock('list')} />
                  </div>
                </div>

                <div className="space-y-6">
                  {state.formFields.article_contentJson_val.map((block, idx) => (
                    <div key={idx} className="group relative bg-card/40 border border-border p-6 rounded-xl hover:border-primary/30 transition-colors">
                      <div className="absolute -left-3 top-6 opacity-0 group-hover:opacity-100 transition-opacity">
                         <div className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                           {block.type?.toUpperCase() || 'BLOCK'}
                         </div>
                      </div>
                      
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-mono text-muted-foreground/50">#Block {idx + 1}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors"
                          onClick={() => handlers.handleRemoveBlock(idx)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      {block.type === 'heading' && (
                        <Input 
                          className="text-2xl font-header font-semibold bg-transparent border-none px-0 focus:ring-0"
                          placeholder="Section Title..." 
                          value={block.text || ''}
                          onChange={(e) => handlers.handleUpdateBlock(idx, { text: e.target.value })}
                        />
                      )}
                      
                      {block.type === 'paragraph' && (
                        <Textarea 
                          className="bg-transparent border-none px-0 min-h-[100px] text-base leading-relaxed focus:ring-0 resize-none"
                          placeholder="Continue the narrative..." 
                          value={block.text || ''}
                          onChange={(e) => handlers.handleUpdateBlock(idx, { text: e.target.value })}
                        />
                      )}
                      
                      {block.type === 'list' && (
                        <Textarea 
                          className="bg-transparent border-none px-0 min-h-[100px] text-base leading-relaxed focus:ring-0 resize-none italic font-body"
                          placeholder="Item 1, Item 2, Item 3..." 
                          value={block.items?.join(',') || ''}
                          onChange={(e) => handlers.handleUpdateBlock(idx, { items: e.target.value.split(',').map(i => i.trim()).filter(Boolean) })}
                        />
                      )}
                    </div>
                  ))}
                  
                  {state.formFields.article_contentJson_val.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-border rounded-xl text-muted-foreground/40">
                      <Plus className="w-8 h-8 mb-2" />
                      <p className="text-sm">Start building your story by adding blocks above</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar (Right) */}
            <div className="lg:col-span-4 sticky top-28 space-y-6">
              
              {/* Card 1: Publishing & Routing */}
              <Card className="bg-card border-border shadow-sm overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="text-sm font-header uppercase tracking-widest text-primary flex items-center">
                    <Send className="w-4 h-4 mr-2" /> Publishing & Routing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 pt-6 px-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">Current Status</label>
                    <Select 
                      value={state.formFields.article_status}
                      onValueChange={(v) => handlers.handleFormFieldChange('article_status', v as any)}
                    >
                      <SelectTrigger className="bg-input border-border h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-sm">
                        {Object.entries(state.STATUS_LABELS).map(([k, label]) => (
                          <SelectItem key={k} value={k}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">Visibility Schedule</label>
                    <Input 
                      type="datetime-local"
                      className="bg-input border-border h-11 px-4"
                      value={state.formFields.article_publishDate}
                      onChange={(e) => handlers.handleFormFieldChange('article_publishDate', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">URL Slug Path</label>
                    <Input 
                       className="bg-input border-border h-11 px-4 font-mono text-sm"
                       placeholder="e.g. unique-route-title"
                       value={state.formFields.article_slug}
                       onChange={(e) => handlers.handleFormFieldChange('article_slug', e.target.value)}
                       onBlur={handlers.handleCheckSlug}
                    />
                    {state.slugValidationMsg && (
                      <p className={`text-[10px] font-medium px-2 py-1 rounded ${state.slugValidationMsg.includes('valid') || state.slugValidationMsg.includes('available') ? 'text-emerald-400 bg-emerald-400/10' : 'text-destructive bg-destructive/10'}`}>
                        {state.slugValidationMsg}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Card 2: Taxonomy */}
              <Card className="bg-card border-border shadow-sm overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="text-sm font-header uppercase tracking-widest text-primary flex items-center">
                    <Tag className="w-4 h-4 mr-2" /> Taxonomy & Discovery
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 pt-6 px-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">Primary Category</label>
                    <Select 
                      value={state.formFields.article_category || ''}
                      onValueChange={(v) => handlers.handleFormFieldChange('article_category', v as any)}
                    >
                      <SelectTrigger className="bg-input border-border h-11">
                        <SelectValue placeholder="Assign Category..." />
                      </SelectTrigger>
                      <SelectContent className="rounded-sm">
                        {Object.entries(state.CATEGORY_LABELS).map(([k, label]) => (
                          <SelectItem key={k} value={k}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">Discover Tags</label>
                    <div className="flex flex-wrap gap-2 mb-3 min-h-[40px] p-2 rounded-md bg-accent/20 border border-border/50">
                      {state.formFields.article_tagsJson_val.map((t, idx) => (
                         <Badge key={idx} variant="secondary" className="pl-3 pr-1 py-1 rounded-sm border-border bg-accent gap-2 text-xs">
                           {t}
                           <button 
                             type="button" 
                             className="hover:text-destructive p-0.5"
                             onClick={() => handlers.handleRemoveTag(idx)}
                           >
                             <X className="w-3 h-3" />
                           </button>
                         </Badge>
                      ))}
                      {state.formFields.article_tagsJson_val.length === 0 && (
                        <span className="text-[10px] text-muted-foreground/60 self-center">No tags defined</span>
                      )}
                    </div>
                    <Input 
                      className="bg-input border-border h-10 px-4"
                      placeholder="Press Enter to add tag..."
                      value={state.tagInput}
                      onChange={(e) => handlers.setTagInput(e.target.value)}
                      onKeyDown={handlers.handleTagKeyDown}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Card 3: Metrics */}
              <Card className="bg-card border-border shadow-sm overflow-hidden border-l-4 border-l-primary">
                <CardHeader className="bg-muted/30 pb-4">
                  <CardTitle className="text-sm font-header uppercase tracking-widest text-primary flex items-center">
                    <Clock className="w-4 h-4 mr-2" /> Engagement Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 px-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">Estimated Read Time</label>
                    <div className="flex items-center gap-3">
                      <Input 
                        type="number"
                        min={1}
                        className="bg-input border-border h-11 px-4 flex-1 text-center font-bold"
                        value={state.formFields.article_estimatedReadTime}
                        onChange={(e) => handlers.handleFormFieldChange('article_estimatedReadTime', Number(e.target.value) || 1)}
                      />
                      <span className="text-sm font-medium text-muted-foreground">minutes</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground italic text-center pt-2">Automated based on word count suggestion</p>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/**
 * Sub-components
 */
const InsightCard = ({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) => (
  <div className="bg-card border border-border p-6 rounded-lg shadow-sm flex items-center gap-6 group hover:border-primary/50 transition-colors">
    <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <div className="flex flex-col">
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">{label}</span>
      <span className="text-3xl font-display font-bold text-foreground">{value.toLocaleString()}</span>
    </div>
  </div>
);

const BlockAction = ({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) => (
  <Button 
    variant="outline" 
    size="sm" 
    className="h-8 px-3 text-[11px] font-bold uppercase tracking-tighter border-border hover:border-primary/50 hover:bg-primary/5 gap-1.5"
    onClick={onClick}
  >
    {icon}
    {label}
  </Button>
);
