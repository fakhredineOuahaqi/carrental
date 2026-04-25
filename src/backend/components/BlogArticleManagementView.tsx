'use client';

import React from 'react';
import { Plus, Search, RefreshCcw, ChevronLeft, Eye, Trash2, Edit3, Clock, Calendar, Tag, Layout, FileText, ChevronRight, Save, Send, X } from "lucide-react";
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
export const BlogArticleManagementView = ({
  state,
  handlers
}: Props) => {
  return <div className="min-h-screen bg-background text-foreground font-body" data-api-unique-id="blogarticlemanagementview-r638e0d9966eda7d3-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
      {state.isComposerMode ? <ComposerView state={state} handlers={handlers} data-api-unique-id="blogarticlemanagementview-r649a914ff620dac4-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" /> : <RosterView state={state} handlers={handlers} data-api-unique-id="blogarticlemanagementview-r1ce0e8a9c1023252-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />}
    </div>;
};

/**
 * 1. ROSTER VIEW (List Interface)
 */
const RosterView = ({
  state,
  handlers
}: Props) => {
  return <div className="flex flex-col" data-api-unique-id="blogarticlemanagementview-rc3c1657c1f37443a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
      {/* Header Section */}
      <section className="w-full border-b border-border bg-card/50" data-controller-name="Global Header" data-api-unique-id="blogarticlemanagementview-r56480bb3e32d6b11-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="blogarticlemanagementview-rdf94e67c4b4b43f3-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6" data-api-unique-id="blogarticlemanagementview-r22372f31f8f5ca08-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
            <div className="space-y-1" data-api-unique-id="blogarticlemanagementview-re029abf6503839e5-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-2" data-api-unique-id="blogarticlemanagementview-r1211906c7c59c26c-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <span data-api-unique-id="blogarticlemanagementview-rb37609f5ed1ba276-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Dashboard</span>
                <ChevronRight className="w-4 h-4" data-api-unique-id="blogarticlemanagementview-r5dfa704456a53c30-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                <span className="text-primary font-medium" data-api-unique-id="blogarticlemanagementview-r9dcc13ce97cb32fc-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Blog Articles</span>
              </nav>
              <h1 className="text-4xl font-display font-semibold tracking-tight" data-api-unique-id="blogarticlemanagementview-r4be27aad2b6d49bf-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Article Management</h1>
              <p className="text-muted-foreground text-sm" data-api-unique-id="blogarticlemanagementview-rce79a15f0bac3f05-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Curate and manage your premium editorial content</p>
            </div>
            <Button size="lg" onClick={handlers.handleComposeNew} className="bg-primary text-primary-foreground hover:bg-primary/90 font-header px-8 h-12 rounded-md shadow-xs transition-all active:scale-95" data-api-unique-id="blogarticlemanagementview-r35852b8699249358-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <Plus className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-r1eda8d3d079a32fa-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
              Compose New Article
            </Button>
          </div>

          {/* Quick Insights */}
          {state.stats && <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8" data-api-unique-id="blogarticlemanagementview-r7215058872b856e6-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <InsightCard label="Total Articles" value={state.stats.stats_total} icon={<FileText className="w-5 h-5" data-api-unique-id="blogarticlemanagementview-re6124315fec255a3-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />} data-api-unique-id="blogarticlemanagementview-re29e3ced122f983b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
              <InsightCard label="Published" value={state.stats.stats_published} icon={<Send className="w-5 h-5" data-api-unique-id="blogarticlemanagementview-r9ce0682fab1dca62-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />} data-api-unique-id="blogarticlemanagementview-rdeb1c5979cf5256d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
              <InsightCard label="Drafts" value={state.stats.stats_drafts} icon={<Edit3 className="w-5 h-5" data-api-unique-id="blogarticlemanagementview-r1d3fc8220f8cc7e5-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />} data-api-unique-id="blogarticlemanagementview-r5b76b806b63cbb37-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
            </div>}
        </div>
      </section>

      {/* Toolbar Section */}
      <section className="w-full bg-background" data-controller-name="Command Toolbar" data-api-unique-id="blogarticlemanagementview-r2119268e76480d78-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
        <div className="container mx-auto px-8 pt-8" data-api-unique-id="blogarticlemanagementview-r21a3428be6fedf49-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
          <div className="flex flex-wrap items-center gap-4 bg-card p-4 rounded-lg border border-border shadow-sm" data-api-unique-id="blogarticlemanagementview-r921b0cad0128c2bf-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
            <div className="flex-1 min-w-[280px]" data-api-unique-id="blogarticlemanagementview-r7a728382aaf8b2d6-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <Input className="h-10 bg-input border-border focus:ring-primary/50 px-4" placeholder="Search Title or Slug..." value={state.searchDraft} onChange={e => handlers.setSearchDraft(e.target.value)} onKeyDown={e => e.key === 'Enter' && handlers.handleSearchSubmit()} data-api-unique-id="blogarticlemanagementview-rece32bacb880caf8-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
            </div>
            
            <Select value={state.spCategory || 'ALL'} onValueChange={handlers.handleCategoryFilterChange} data-api-unique-id="blogarticlemanagementview-rf458e4837cd9d81e-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <SelectTrigger className="w-[180px] h-10 bg-input border-border" data-api-unique-id="blogarticlemanagementview-r23b932ab7daaca25-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <SelectValue placeholder="All Categories" data-api-unique-id="blogarticlemanagementview-r2255c5188c1a857a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
              </SelectTrigger>
              <SelectContent className="rounded-sm" data-api-unique-id="blogarticlemanagementview-r5d27954642cacab5-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <SelectItem value="ALL" data-api-unique-id="blogarticlemanagementview-r16f538b2ef19084a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">All Categories</SelectItem>
                {Object.entries(state.CATEGORY_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id="blogarticlemanagementview-r7fb90221c519b895-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">{label}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select value={state.spStatus || 'ALL'} onValueChange={handlers.handleStatusFilterChange} data-api-unique-id="blogarticlemanagementview-ree1b9411998f68d9-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <SelectTrigger className="w-[160px] h-10 bg-input border-border" data-api-unique-id="blogarticlemanagementview-r2635fb52dfcec77a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <SelectValue placeholder="All Status" data-api-unique-id="blogarticlemanagementview-r2ae8267dc00b447b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
              </SelectTrigger>
              <SelectContent className="rounded-sm" data-api-unique-id="blogarticlemanagementview-r30dbffef2eb6ab53-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <SelectItem value="ALL" data-api-unique-id="blogarticlemanagementview-r5306ed854013893a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">All Status</SelectItem>
                {Object.entries(state.STATUS_LABELS).map(([key, label], index) => <SelectItem key={key} value={key} data-api-unique-id="blogarticlemanagementview-r1c9ff40099ed908a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">{label}</SelectItem>)}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2" data-api-unique-id="blogarticlemanagementview-r81f2e4cda901f9ed-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <Button onClick={handlers.handleSearchSubmit} className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6" data-api-unique-id="blogarticlemanagementview-r934eaa1b5829b2c1-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                Search
              </Button>
              <Button variant="outline" onClick={handlers.clearSearch} className="h-10 px-4 border-border hover:bg-accent hover:text-accent-foreground" data-api-unique-id="blogarticlemanagementview-r9c7f998fc86bbdd4-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <RefreshCcw className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-r57128be5cffe95f0-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                Reset
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid/Table Section */}
      <section className="w-full bg-background" data-controller-name="Article Roster Grid" data-api-unique-id="blogarticlemanagementview-rcdb8e9e03cec855c-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
        <div className="container mx-auto px-8 py-8" data-api-unique-id="blogarticlemanagementview-r133550119191dc20-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
          <div className="rounded-lg border border-border bg-card overflow-hidden shadow-md" data-api-unique-id="blogarticlemanagementview-rd465d276a63aadf2-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
            <Table data-api-unique-id="blogarticlemanagementview-rdaa983c7fcc05226-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <TableHeader className="bg-muted/50" data-api-unique-id="blogarticlemanagementview-re1a53fdd5dd1214f-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <TableRow className="hover:bg-transparent border-border" data-api-unique-id="blogarticlemanagementview-r8c66ab3585dac96b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <TableHead className="w-[100px] font-header py-4" data-api-unique-id="blogarticlemanagementview-r19c50ef9ccba10e2-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Media</TableHead>
                  <TableHead className="font-header" data-api-unique-id="blogarticlemanagementview-r587fc0ec9ff67004-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Article Identity</TableHead>
                  <TableHead className="font-header" data-api-unique-id="blogarticlemanagementview-r1681a99ae2964ab6-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Taxonomy</TableHead>
                  <TableHead className="font-header" data-api-unique-id="blogarticlemanagementview-r913acf5d58eb3da1-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Engagement</TableHead>
                  <TableHead className="font-header" data-api-unique-id="blogarticlemanagementview-r971f5fb9bed3b114-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Status</TableHead>
                  <TableHead className="font-header" data-api-unique-id="blogarticlemanagementview-r1f9d574ec25e90c1-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Timeline</TableHead>
                  <TableHead className="text-right font-header" data-api-unique-id="blogarticlemanagementview-rf7eb634307f9ce87-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody data-api-unique-id="blogarticlemanagementview-r7197cbb483c72e4b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                {state.loading ? <TableRow data-api-unique-id="blogarticlemanagementview-rf8b99a1aeb4dfb09-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <TableCell colSpan={7} className="h-48 text-center text-muted-foreground italic" data-api-unique-id="blogarticlemanagementview-rc1ce7d23d4e8545d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                      Loading luxury archives...
                    </TableCell>
                  </TableRow> : state.list.length === 0 ? <TableRow data-api-unique-id="blogarticlemanagementview-r7c97728f8ed808f9-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <TableCell colSpan={7} className="h-48 text-center text-muted-foreground italic" data-api-unique-id="blogarticlemanagementview-r1c6f8cf869f5e7f6-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                      No articles match your selection.
                    </TableCell>
                  </TableRow> : state.list.map((item, index) => <TableRow key={item.article_id} className="group hover:bg-accent/50 transition-colors border-border" data-api-unique-id="blogarticlemanagementview-r2dc3a3bd61f91b9f-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                      <TableCell className="py-4" data-api-unique-id="blogarticlemanagementview-rb618689279a85f79-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                        <div className="w-16 h-12 rounded-md overflow-hidden bg-muted border border-border" data-api-unique-id="blogarticlemanagementview-rbb80c778f57e1376-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                          <EditableImg propKey={`article-thumb-${item.article_id}`} keywords={item.article_featuredImageUrl || 'blog cover art'} className="w-full h-full object-cover" data-api-unique-id="blogarticlemanagementview-reeb61343cc5d39ae-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id="blogarticlemanagementview-r252e9a8ad59cea0f-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                        <div className="flex flex-col gap-0.5" data-api-unique-id="blogarticlemanagementview-r7eb0f24b659460e4-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                          <span className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors" data-api-unique-id="blogarticlemanagementview-r15cb1403cf508f64-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                            {item.article_title}
                          </span>
                          <span className="text-xs text-muted-foreground font-mono" data-api-unique-id="blogarticlemanagementview-rf90f57cf7cf1f32f-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">/{item.article_slug}</span>
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id="blogarticlemanagementview-r35a578b7550c7688-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                        <Badge variant="outline" className="font-medium bg-muted/30 border-primary/20 text-primary-foreground/90" data-api-unique-id="blogarticlemanagementview-r9036f5e5a3af7e7a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                          {state.CATEGORY_LABELS[item.article_category]}
                        </Badge>
                      </TableCell>
                      <TableCell data-api-unique-id="blogarticlemanagementview-r37eedae386f4907e-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                        <div className="flex items-center text-sm text-muted-foreground" data-api-unique-id="blogarticlemanagementview-re046b829e36f95d1-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                          <Clock className="w-3.5 h-3.5 mr-1.5 opacity-60" data-api-unique-id="blogarticlemanagementview-rf6d43da622ba6830-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                          {item.article_estimatedReadTime} min
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id="blogarticlemanagementview-rdab1feac9bbc5830-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                        <div className="flex items-center gap-2" data-api-unique-id="blogarticlemanagementview-r6db5d5b85781c98a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                          <div className={`w-2 h-2 rounded-full ${item.article_status === 'PUBLISHED' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]'}`} data-api-unique-id="blogarticlemanagementview-r18c2b00d870760ca-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                          <span className="text-xs font-semibold tracking-wide uppercase" data-api-unique-id="blogarticlemanagementview-r0ead28b71abe6eb0-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                            {state.STATUS_LABELS[item.article_status]}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell data-api-unique-id="blogarticlemanagementview-r8a6e2f637ab03cda-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                        <div className="flex items-center text-sm text-muted-foreground" data-api-unique-id="blogarticlemanagementview-rb0bd5a7e2fa8a3e9-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                          <Calendar className="w-3.5 h-3.5 mr-1.5 opacity-60" data-api-unique-id="blogarticlemanagementview-rf63d03cc05965c73-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                          {item.article_publishDate ? new Date(item.article_publishDate).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    }) : 'Unscheduled'}
                        </div>
                      </TableCell>
                      <TableCell className="text-right" data-api-unique-id="blogarticlemanagementview-re3161652ef1ca259-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id="blogarticlemanagementview-r2895d518e5562085-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary" onClick={() => handlers.navigateToEdit(item.article_id)} data-api-unique-id="blogarticlemanagementview-r4356741e11280845-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                            <Edit3 className="w-4 h-4" data-api-unique-id="blogarticlemanagementview-r0d6390409044f5a8-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary" onClick={() => handlers.openPreview(item.article_slug)} data-api-unique-id="blogarticlemanagementview-r9a1fae696333feb8-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                            <Eye className="w-4 h-4" data-api-unique-id="blogarticlemanagementview-r048bfd76d26965e9-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive" onClick={() => handlers.setDeleteTargetId(item.article_id)} data-api-unique-id="blogarticlemanagementview-r40a24f3acc7fd214-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                            <Trash2 className="w-4 h-4" data-api-unique-id="blogarticlemanagementview-rfae4bfaacf6dff98-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>)}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {state.total > 0 && <div className="mt-8 flex items-center justify-between bg-card p-4 rounded-lg border border-border" data-api-unique-id="blogarticlemanagementview-r7a0621a02048932c-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <span className="text-sm text-muted-foreground" data-api-unique-id="blogarticlemanagementview-rf96c81e4bcf38dac-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                Showing <span className="font-medium text-foreground" data-api-unique-id="blogarticlemanagementview-re97a33459b5f0529-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">{(state.page - 1) * state.pageSize + 1}</span> to <span className="font-medium text-foreground" data-api-unique-id="blogarticlemanagementview-r920766dd0a72e9fa-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">{Math.min(state.page * state.pageSize, state.total)}</span> of <span className="font-medium text-foreground" data-api-unique-id="blogarticlemanagementview-rd526d4bb05ed166d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">{state.total}</span> entries
              </span>
              <div className="flex items-center gap-3" data-api-unique-id="blogarticlemanagementview-r3bf82c8b025137ff-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <Button variant="outline" disabled={state.page <= 1} onClick={() => handlers.setPage(state.page - 1)} className="h-9 px-4 border-border" data-api-unique-id="blogarticlemanagementview-r92cd6752438ca090-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <ChevronLeft className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-r9cc367b240ca8ee7-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                  Previous
                </Button>
                <div className="flex items-center justify-center h-9 px-4 rounded bg-muted/50 border border-border text-sm font-medium" data-api-unique-id="blogarticlemanagementview-r9f2b97db8c1b3d71-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  Page {state.page}
                </div>
                <Button variant="outline" disabled={state.page * state.pageSize >= state.total} onClick={() => handlers.setPage(state.page + 1)} className="h-9 px-4 border-border" data-api-unique-id="blogarticlemanagementview-rcd27049b87c5ef20-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" data-api-unique-id="blogarticlemanagementview-rb54072995983f6bd-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                </Button>
              </div>
            </div>}
        </div>
      </section>

      {/* Delete Confirmation Dialog */}
      <Dialog open={state.deleteTargetId !== null} onOpenChange={open => !open && handlers.setDeleteTargetId(null)} data-api-unique-id="blogarticlemanagementview-r51b817bc939bf3bc-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
        <DialogContent className="sm:max-w-[425px] bg-card border-border h-auto overflow-auto" data-api-unique-id="blogarticlemanagementview-rb1646ada6fa75a8e-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
          <DialogHeader data-api-unique-id="blogarticlemanagementview-rf8b127fabb8b3898-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
            <DialogTitle className="text-2xl font-display font-semibold" data-api-unique-id="blogarticlemanagementview-r99b8c81351038adb-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Confirm Deletion</DialogTitle>
            <DialogDescription className="text-muted-foreground pt-2" data-api-unique-id="blogarticlemanagementview-redb23085fafe46bf-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              This will permanently remove the article from your repository. This action is irreversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6 gap-2" data-api-unique-id="blogarticlemanagementview-ra4c06d02b3a1371d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
            <Button variant="ghost" onClick={() => handlers.setDeleteTargetId(null)} className="flex-1 border-border" data-api-unique-id="blogarticlemanagementview-r9347804c464a390e-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handlers.triggerDelete} className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90" data-api-unique-id="blogarticlemanagementview-r26d369eb0da433de-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              Permanently Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
};

/**
 * 2. COMPOSER VIEW (Edit/Add Interface)
 */
const ComposerView = ({
  state,
  handlers
}: Props) => {
  if (state.composerLoading) {
    return <div className="flex h-screen items-center justify-center bg-background" data-api-unique-id="blogarticlemanagementview-r6369978750933079-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
        <div className="flex flex-col items-center gap-4" data-api-unique-id="blogarticlemanagementview-r4717c3e889881ff9-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" data-api-unique-id="blogarticlemanagementview-r45aac18366f8feb5-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
          <span className="text-muted-foreground font-medium animate-pulse" data-api-unique-id="blogarticlemanagementview-r0aa5ddfae50a2c30-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Initializing Composer Canvas...</span>
        </div>
      </div>;
  }
  return <div className="flex flex-col" data-api-unique-id="blogarticlemanagementview-rd0fb00ae7bc57a36-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
      {/* Sticky Composer Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur-sm shadow-sm" data-controller-name="Composer Sticky Header" data-api-unique-id="blogarticlemanagementview-r1265db4e3821ddfd-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
        <div className="container mx-auto px-8 h-20 flex items-center justify-between" data-api-unique-id="blogarticlemanagementview-r36f3f570ad13030b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
          <div className="flex items-center gap-6" data-api-unique-id="blogarticlemanagementview-rddb2aff4bb79018e-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
            <Button variant="ghost" onClick={handlers.navigateBack} className="group hover:bg-transparent px-0 text-muted-foreground hover:text-primary transition-colors" data-api-unique-id="blogarticlemanagementview-r5af95318b90560e5-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" data-api-unique-id="blogarticlemanagementview-r34d735e70ec52a0a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
              Back to Roster
            </Button>
            <Separator orientation="vertical" className="h-8 border-border" data-api-unique-id="blogarticlemanagementview-r061a682aa8e66b28-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
            <div className="flex flex-col" data-api-unique-id="blogarticlemanagementview-r9cd7fbc6530587b2-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold" data-api-unique-id="blogarticlemanagementview-rd967d1ce9d25b96a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Workspace</span>
              <h2 className="text-xl font-header font-bold text-foreground" data-api-unique-id="blogarticlemanagementview-r05e5775acbe6d898-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                {state.articleId === 'new' ? 'Create New Masterpiece' : 'Refining Article'}
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-3" data-api-unique-id="blogarticlemanagementview-r78bf89f124205d29-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
            <Button variant="outline" size="sm" className="h-10 px-4 border-border hover:bg-accent" data-api-unique-id="blogarticlemanagementview-ree2c5411f6fea72b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <Eye className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-r64377ae073e9d096-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" /> Preview
            </Button>
            <Button variant="outline" size="sm" onClick={() => handlers.pushToServer('DRAFT')} disabled={state.saving} className="h-10 px-4 border-border hover:bg-primary/10 hover:text-primary" data-api-unique-id="blogarticlemanagementview-rc201398916d0ecb5-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <Save className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-r5d408e8f51791299-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" /> Save as Draft
            </Button>
            <Button size="sm" onClick={() => handlers.pushToServer('PUBLISHED')} disabled={state.saving} className="h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90 font-header shadow-xs" data-api-unique-id="blogarticlemanagementview-r0fdce9a0429f5651-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              <Send className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-r5bbdca19b2506444-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" /> 
              {state.saving ? 'Processing...' : 'Publish Article'}
            </Button>
          </div>
        </div>
      </header>

      {/* Workspace Grid */}
      <section className="w-full bg-background" data-controller-name="Composer Workspace" data-api-unique-id="blogarticlemanagementview-re684de033356b422-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
        <div className="container mx-auto px-8 py-10" data-api-unique-id="blogarticlemanagementview-ra7ef47c7e2e98fba-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start" data-api-unique-id="blogarticlemanagementview-r0537027e5b0aa684-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
            
            {/* Main Canvas (Left) */}
            <div className="lg:col-span-8 space-y-10" data-api-unique-id="blogarticlemanagementview-r04d59aa47112cc1d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              
              {/* Cover Media Block */}
              <div className="space-y-4" data-api-unique-id="blogarticlemanagementview-r06f0159a6d66cc9e-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <div className="flex items-center justify-between" data-api-unique-id="blogarticlemanagementview-rc796fd9ceced3cfa-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <label className="text-lg font-header font-semibold" data-api-unique-id="blogarticlemanagementview-r298b8ae4c06271f8-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Featured Media</label>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded" data-api-unique-id="blogarticlemanagementview-ra79d53585747eae6-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Asset URL</span>
                </div>
                <div className="group relative w-full h-[400px] rounded-xl overflow-hidden bg-accent/30 border border-border" data-api-unique-id="blogarticlemanagementview-r3e26e36449614daa-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  {state.formFields.article_featuredImageUrl ? <EditableImg propKey="composer-cover" keywords={state.formFields.article_featuredImageUrl} needLargeImage={true} description="Featured article cover image" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-api-unique-id="blogarticlemanagementview-r2382842cb0ae4e98-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" /> : <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground gap-4" data-api-unique-id="blogarticlemanagementview-r90c9f90bb511a1dc-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                      <Layout className="w-16 h-16 opacity-10" data-api-unique-id="blogarticlemanagementview-rcc948f6683cab201-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                      <p className="text-sm italic" data-api-unique-id="blogarticlemanagementview-r7f068ff7d3099a9d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Input image URL below to preview cover asset</p>
                    </div>}
                  <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-background/90 to-transparent" data-api-unique-id="blogarticlemanagementview-r86f9b88f17a40a89-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <Input className="bg-card/80 border-border/50 text-foreground placeholder:text-muted-foreground/60 focus:bg-card h-11 px-4" placeholder="Paste cover image URL (https://...)" value={state.formFields.article_featuredImageUrl} onChange={e => handlers.handleFormFieldChange('article_featuredImageUrl', e.target.value)} data-api-unique-id="blogarticlemanagementview-rfcf654f0891b27fd-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                  </div>
                </div>
              </div>

              {/* Identity Block */}
              <div className="space-y-4" data-api-unique-id="blogarticlemanagementview-ra1e68c8b999b4c56-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <label className="text-sm font-header font-bold uppercase tracking-widest text-primary/80" data-api-unique-id="blogarticlemanagementview-r8968316fe74f0f62-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Article Headline</label>
                <Input className="text-4xl md:text-5xl font-display font-bold bg-transparent border-none focus:ring-0 px-0 h-auto placeholder:text-muted-foreground/20 leading-tight" placeholder="The Silent Evolution of Electric Speed..." value={state.formFields.article_title} onChange={e => handlers.handleFormFieldChange('article_title', e.target.value)} data-api-unique-id="blogarticlemanagementview-rf44524f3b50f8165-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
              </div>

              {/* Excerpt Block */}
              <div className="space-y-4" data-api-unique-id="blogarticlemanagementview-redea54fc7fb47c5b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <label className="text-sm font-header font-bold uppercase tracking-widest text-primary/80" data-api-unique-id="blogarticlemanagementview-r3ff0b319052011a6-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Editorial Excerpt</label>
                <Textarea className="bg-card border-border min-h-[120px] text-lg text-muted-foreground leading-relaxed focus:ring-primary/30 p-6 rounded-lg" placeholder="Craft a captivating hook for your readers..." value={state.formFields.article_excerpt} onChange={e => handlers.handleFormFieldChange('article_excerpt', e.target.value)} data-api-unique-id="blogarticlemanagementview-rf52bf3aa389d6c85-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
              </div>

              {/* Rich Text Canvas */}
              <div className="space-y-6 pt-6 border-t border-border" data-api-unique-id="blogarticlemanagementview-r9a512ac7c7d6fac8-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <div className="flex items-center justify-between" data-api-unique-id="blogarticlemanagementview-r6d6e2ddc02b2421b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <label className="text-sm font-header font-bold uppercase tracking-widest text-primary/80" data-api-unique-id="blogarticlemanagementview-r28b821749eeebc45-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Content Canvas</label>
                  <div className="flex gap-2" data-api-unique-id="blogarticlemanagementview-r025a1863bc1cc9e0-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <BlockAction icon={<FileText className="w-3.5 h-3.5" data-api-unique-id="blogarticlemanagementview-rb41ae9727d5f5f5a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />} label="Heading" onClick={() => handlers.handleAddBlock('heading')} data-api-unique-id="blogarticlemanagementview-rff25ed53b3564bbc-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                    <BlockAction icon={<Layout className="w-3.5 h-3.5" data-api-unique-id="blogarticlemanagementview-r32fca3640b5154f6-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />} label="Paragraph" onClick={() => handlers.handleAddBlock('paragraph')} data-api-unique-id="blogarticlemanagementview-r0d03682b82d52427-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                    <BlockAction icon={<Plus className="w-3.5 h-3.5" data-api-unique-id="blogarticlemanagementview-r9b3f8f29840c1dd1-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />} label="List" onClick={() => handlers.handleAddBlock('list')} data-api-unique-id="blogarticlemanagementview-r63e6fb67eb16fa86-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                  </div>
                </div>

                <div className="space-y-6" data-api-unique-id="blogarticlemanagementview-r248ef8ceac45ae28-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  {state.formFields.article_contentJson_val.map((block, index) => <div key={index} className="group relative bg-card/40 border border-border p-6 rounded-xl hover:border-primary/30 transition-colors" data-api-unique-id="blogarticlemanagementview-r9b1394de00f9d648-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                      <div className="absolute -left-3 top-6 opacity-0 group-hover:opacity-100 transition-opacity" data-api-unique-id="blogarticlemanagementview-ra70e4b0bd4d63c2b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                         <div className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded shadow-sm" data-api-unique-id="blogarticlemanagementview-r8a9b19622f3ebb12-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                           {block.type?.toUpperCase() || 'BLOCK'}
                         </div>
                      </div>
                      
                      <div className="flex justify-between items-start mb-4" data-api-unique-id="blogarticlemanagementview-r6f70b5b9311212ff-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                        <span className="text-xs font-mono text-muted-foreground/50" data-api-unique-id="blogarticlemanagementview-rabc5527e7b54549a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">#Block {index + 1}</span>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors" onClick={() => handlers.handleRemoveBlock(index)} data-api-unique-id="blogarticlemanagementview-r34a8169184b4aaa0-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                          <Trash2 className="w-4 h-4" data-api-unique-id="blogarticlemanagementview-r512b69e79030a3e2-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                        </Button>
                      </div>
                      
                      {block.type === 'heading' && <Input className="text-2xl font-header font-semibold bg-transparent border-none px-0 focus:ring-0" placeholder="Section Title..." value={block.text || ''} onChange={e => handlers.handleUpdateBlock(index, {
                    text: e.target.value
                  })} data-api-unique-id="blogarticlemanagementview-r7000aa88fe2e2e5c-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />}
                      
                      {block.type === 'paragraph' && <Textarea className="bg-transparent border-none px-0 min-h-[100px] text-base leading-relaxed focus:ring-0 resize-none" placeholder="Continue the narrative..." value={block.text || ''} onChange={e => handlers.handleUpdateBlock(index, {
                    text: e.target.value
                  })} data-api-unique-id="blogarticlemanagementview-r3095d252968812dd-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />}
                      
                      {block.type === 'list' && <Textarea className="bg-transparent border-none px-0 min-h-[100px] text-base leading-relaxed focus:ring-0 resize-none italic font-body" placeholder="Item 1, Item 2, Item 3..." value={block.items?.join(',') || ''} onChange={e => handlers.handleUpdateBlock(index, {
                    items: e.target.value.split(',').map((i, index1) => i.trim()).filter(Boolean)
                  })} data-api-unique-id="blogarticlemanagementview-rd47cff9abae36e14-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />}
                    </div>)}
                  
                  {state.formFields.article_contentJson_val.length === 0 && <div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-border rounded-xl text-muted-foreground/40" data-api-unique-id="blogarticlemanagementview-r7af4b19f3aa9f71d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                      <Plus className="w-8 h-8 mb-2" data-api-unique-id="blogarticlemanagementview-r1831219a7e195401-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                      <p className="text-sm" data-api-unique-id="blogarticlemanagementview-r282daff739e3f232-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Start building your story by adding blocks above</p>
                    </div>}
                </div>
              </div>
            </div>

            {/* Sidebar (Right) */}
            <div className="lg:col-span-4 sticky top-28 space-y-6" data-api-unique-id="blogarticlemanagementview-r281640d43c4cc2ec-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
              
              {/* Card 1: Publishing & Routing */}
              <Card className="bg-card border-border shadow-sm overflow-hidden" data-api-unique-id="blogarticlemanagementview-rea5b04a631c9da05-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <CardHeader className="bg-muted/30 pb-4" data-api-unique-id="blogarticlemanagementview-r6d66dc2a0a707954-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <CardTitle className="text-sm font-header uppercase tracking-widest text-primary flex items-center" data-api-unique-id="blogarticlemanagementview-r12575ab2f30302d0-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <Send className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-r0130a6041faeb76b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" /> Publishing & Routing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 pt-6 px-6" data-api-unique-id="blogarticlemanagementview-r9e69600187a7287b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <div className="space-y-2" data-api-unique-id="blogarticlemanagementview-r72c380820f166cc1-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <label className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id="blogarticlemanagementview-r0a17f1482c506dcc-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Current Status</label>
                    <Select value={state.formFields.article_status} onValueChange={v => handlers.handleFormFieldChange('article_status', v as any)} data-api-unique-id="blogarticlemanagementview-r7997319cb36a5d15-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                      <SelectTrigger className="bg-input border-border h-11" data-api-unique-id="blogarticlemanagementview-rf8ce904bc1a880c5-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                        <SelectValue data-api-unique-id="blogarticlemanagementview-r0d158ad843a3fdd5-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                      </SelectTrigger>
                      <SelectContent className="rounded-sm" data-api-unique-id="blogarticlemanagementview-r6d0381859320bbba-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                        {Object.entries(state.STATUS_LABELS).map(([k, label], index) => <SelectItem key={k} value={k} data-api-unique-id="blogarticlemanagementview-red1f7b9520f7d5bf-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2" data-api-unique-id="blogarticlemanagementview-r73a733954c1260e0-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <label className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id="blogarticlemanagementview-r214fc4b0b3a94576-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Visibility Schedule</label>
                    <Input type="datetime-local" className="bg-input border-border h-11 px-4" value={state.formFields.article_publishDate} onChange={e => handlers.handleFormFieldChange('article_publishDate', e.target.value)} data-api-unique-id="blogarticlemanagementview-rd30114a09dc6395e-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                  </div>

                  <div className="space-y-2" data-api-unique-id="blogarticlemanagementview-r1061b1b688002b2d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <label className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id="blogarticlemanagementview-rda422c69e6ff2010-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">URL Slug Path</label>
                    <Input className="bg-input border-border h-11 px-4 font-mono text-sm" placeholder="e.g. unique-route-title" value={state.formFields.article_slug} onChange={e => handlers.handleFormFieldChange('article_slug', e.target.value)} onBlur={handlers.handleCheckSlug} data-api-unique-id="blogarticlemanagementview-r234952f556eaf0ce-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                    {state.slugValidationMsg && <p className={`text-[10px] font-medium px-2 py-1 rounded ${state.slugValidationMsg.includes('valid') || state.slugValidationMsg.includes('available') ? 'text-emerald-400 bg-emerald-400/10' : 'text-destructive bg-destructive/10'}`} data-api-unique-id="blogarticlemanagementview-raa27befc3cf9fcfd-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                        {state.slugValidationMsg}
                      </p>}
                  </div>
                </CardContent>
              </Card>

              {/* Card 2: Taxonomy */}
              <Card className="bg-card border-border shadow-sm overflow-hidden" data-api-unique-id="blogarticlemanagementview-r56d42c12049098eb-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <CardHeader className="bg-muted/30 pb-4" data-api-unique-id="blogarticlemanagementview-rb165d27944376846-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <CardTitle className="text-sm font-header uppercase tracking-widest text-primary flex items-center" data-api-unique-id="blogarticlemanagementview-r20dccdc6f54566be-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <Tag className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-r75d4e839fe8e9327-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" /> Taxonomy & Discovery
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5 pt-6 px-6" data-api-unique-id="blogarticlemanagementview-r89a1b0a9ac4a39e0-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <div className="space-y-2" data-api-unique-id="blogarticlemanagementview-r0df6282133eb5902-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <label className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id="blogarticlemanagementview-r6a25558aff05468f-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Primary Category</label>
                    <Select value={state.formFields.article_category || ''} onValueChange={v => handlers.handleFormFieldChange('article_category', v as any)} data-api-unique-id="blogarticlemanagementview-r89477fc012224c8d-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                      <SelectTrigger className="bg-input border-border h-11" data-api-unique-id="blogarticlemanagementview-r96c7cd89d5678a03-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                        <SelectValue placeholder="Assign Category..." data-api-unique-id="blogarticlemanagementview-r56fc026ec419de70-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                      </SelectTrigger>
                      <SelectContent className="rounded-sm" data-api-unique-id="blogarticlemanagementview-r18859be6f0c3fdbb-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                        {Object.entries(state.CATEGORY_LABELS).map(([k, label], index) => <SelectItem key={k} value={k} data-api-unique-id="blogarticlemanagementview-r039f4d15106c6c2f-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">{label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2" data-api-unique-id="blogarticlemanagementview-rdab32c0f0c06a1a4-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <label className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id="blogarticlemanagementview-r0b6d53467c9c96ca-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Discover Tags</label>
                    <div className="flex flex-wrap gap-2 mb-3 min-h-[40px] p-2 rounded-md bg-accent/20 border border-border/50" data-api-unique-id="blogarticlemanagementview-ra982efa92530c9e7-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                      {state.formFields.article_tagsJson_val.map((t, index) => <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1 rounded-sm border-border bg-accent gap-2 text-xs" data-api-unique-id="blogarticlemanagementview-r3ffb9b5a0f2eff86-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                           {t}
                           <button type="button" className="hover:text-destructive p-0.5" onClick={() => handlers.handleRemoveTag(index)} data-api-unique-id="blogarticlemanagementview-rf9a595d8fc900c7f-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1">
                             <X className="w-3 h-3" data-api-unique-id="blogarticlemanagementview-r5287b4042be10412-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" data-api-in-loop="1" />
                           </button>
                         </Badge>)}
                      {state.formFields.article_tagsJson_val.length === 0 && <span className="text-[10px] text-muted-foreground/60 self-center" data-api-unique-id="blogarticlemanagementview-rb32e0da6cd64965a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">No tags defined</span>}
                    </div>
                    <Input className="bg-input border-border h-10 px-4" placeholder="Press Enter to add tag..." value={state.tagInput} onChange={e => handlers.setTagInput(e.target.value)} onKeyDown={handlers.handleTagKeyDown} data-api-unique-id="blogarticlemanagementview-r15b86f16cf54b481-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                  </div>
                </CardContent>
              </Card>

              {/* Card 3: Metrics */}
              <Card className="bg-card border-border shadow-sm overflow-hidden border-l-4 border-l-primary" data-api-unique-id="blogarticlemanagementview-r05b81402d27b8b98-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                <CardHeader className="bg-muted/30 pb-4" data-api-unique-id="blogarticlemanagementview-rc5e3a102465f208e-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <CardTitle className="text-sm font-header uppercase tracking-widest text-primary flex items-center" data-api-unique-id="blogarticlemanagementview-r3e0911c73fda3c9a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <Clock className="w-4 h-4 mr-2" data-api-unique-id="blogarticlemanagementview-ra9d107216573d915-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" /> Engagement Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 px-6" data-api-unique-id="blogarticlemanagementview-re2de16237d9b23bf-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                  <div className="space-y-2" data-api-unique-id="blogarticlemanagementview-r51aaa77c3652c300-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                    <label className="text-xs font-semibold text-muted-foreground uppercase" data-api-unique-id="blogarticlemanagementview-rc6e9f608dbb34134-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Estimated Read Time</label>
                    <div className="flex items-center gap-3" data-api-unique-id="blogarticlemanagementview-r10f625ef5e34d96a-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
                      <Input type="number" min={1} className="bg-input border-border h-11 px-4 flex-1 text-center font-bold" value={state.formFields.article_estimatedReadTime} onChange={e => handlers.handleFormFieldChange('article_estimatedReadTime', Number(e.target.value) || 1)} data-api-unique-id="blogarticlemanagementview-r0e08957b09ae39a4-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView" />
                      <span className="text-sm font-medium text-muted-foreground" data-api-unique-id="blogarticlemanagementview-r5e35ab10fa1eedaa-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">minutes</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground italic text-center pt-2" data-api-unique-id="blogarticlemanagementview-r87b8e04651ae308c-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">Automated based on word count suggestion</p>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </section>
    </div>;
};

/**
 * Sub-components
 */
const InsightCard = ({
  label,
  value,
  icon
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) => <div className="bg-card border border-border p-6 rounded-lg shadow-sm flex items-center gap-6 group hover:border-primary/50 transition-colors" data-api-unique-id="blogarticlemanagementview-rbbbd70590a0cbcde-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
    <div className="w-12 h-12 rounded-full bg-accent/50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform" data-api-unique-id="blogarticlemanagementview-r60c2d880f0f73eda-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
      {icon}
    </div>
    <div className="flex flex-col" data-api-unique-id="blogarticlemanagementview-r6c4a2fa7f2335572-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1" data-api-unique-id="blogarticlemanagementview-r21384011a32cce3b-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">{label}</span>
      <span className="text-3xl font-display font-bold text-foreground" data-api-unique-id="blogarticlemanagementview-rfaaa264801f0bd23-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">{value.toLocaleString()}</span>
    </div>
  </div>;
const BlockAction = ({
  icon,
  label,
  onClick
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) => <Button variant="outline" size="sm" className="h-8 px-3 text-[11px] font-bold uppercase tracking-tighter border-border hover:border-primary/50 hover:bg-primary/5 gap-1.5" onClick={onClick} data-api-unique-id="blogarticlemanagementview-re68c7fa4141368c7-s3911399726" data-api-unique-page-name="src/backend/components/BlogArticleManagementView">
    {icon}
    {label}
  </Button>;