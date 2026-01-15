import React, { useState } from 'react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Star, Search, FileText, User, Building, Code, Bookmark } from 'lucide-react';
import { PageHeader } from '@/app/components/common/PageHeader';

export function FavoritesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const favorites = {
    papers: [
      {
        id: 1,
        title: 'Attention Is All You Need',
        authors: 'Vaswani et al.',
        year: 2017,
        citations: 89234,
        tags: ['Transformer', 'NLP']
      },
      {
        id: 2,
        title: 'BERT: Pre-training of Deep Bidirectional Transformers',
        authors: 'Devlin et al.',
        year: 2018,
        citations: 56789,
        tags: ['BERT', 'Pre-training']
      },
      {
        id: 3,
        title: 'GPT-3: Language Models are Few-Shot Learners',
        authors: 'Brown et al.',
        year: 2020,
        citations: 34567,
        tags: ['GPT', 'Few-shot']
      }
    ],
    authors: [
      { id: 1, name: 'Geoffrey Hinton', affiliation: 'Google DeepMind', papers: 342 },
      { id: 2, name: 'Yann LeCun', affiliation: 'Meta AI', papers: 298 },
      { id: 3, name: 'Yoshua Bengio', affiliation: 'MILA', papers: 456 }
    ],
    institutions: [
      { id: 1, name: 'Stanford NLP Lab', members: 45, papers: 1234 },
      { id: 2, name: 'Google Brain', members: 120, papers: 2345 },
      { id: 3, name: 'OpenAI Research', members: 89, papers: 678 }
    ],
    code: [
      { id: 1, name: 'Transformers Library', stars: 95432, language: 'Python' },
      { id: 2, name: 'BERT Implementation', stars: 34567, language: 'PyTorch' },
      { id: 3, name: 'GPT-2 Model', stars: 23456, language: 'TensorFlow' }
    ]
  };

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        icon={Bookmark}
        title="收藏夹"
        subtitle="您收藏的文献、作者、机构和代码"
        actions={
          <Button variant="outline">
            <Bookmark className="mr-2 h-4 w-4" />
            管理标签
          </Button>
        }
      />

      {/* 搜索栏 */}
      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜索收藏内容..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </Card>

      {/* 分类标签页 */}
      <Tabs defaultValue="papers">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="papers">
            <FileText className="mr-2 h-4 w-4" />
            文献 ({favorites.papers.length})
          </TabsTrigger>
          <TabsTrigger value="authors">
            <User className="mr-2 h-4 w-4" />
            作者 ({favorites.authors.length})
          </TabsTrigger>
          <TabsTrigger value="institutions">
            <Building className="mr-2 h-4 w-4" />
            机构 ({favorites.institutions.length})
          </TabsTrigger>
          <TabsTrigger value="code">
            <Code className="mr-2 h-4 w-4" />
            代码 ({favorites.code.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="papers" className="space-y-4 mt-6">
          {favorites.papers.map((paper) => (
            <Card key={paper.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">{paper.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {paper.authors} · {paper.year} · 引用 {paper.citations.toLocaleString()} 次
                  </p>
                  <div className="flex gap-2">
                    {paper.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="authors" className="space-y-4 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {favorites.authors.map((author) => (
              <Card key={author.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="h-12 w-12 bg-[#50C878] rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{author.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{author.affiliation}</p>
                      <Badge variant="outline">{author.papers} 篇论文</Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="institutions" className="space-y-4 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {favorites.institutions.map((inst) => (
              <Card key={inst.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="h-12 w-12 bg-[#E27A4A] rounded-lg flex items-center justify-center">
                      <Building className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{inst.name}</h3>
                      <div className="flex gap-2 text-sm text-muted-foreground">
                        <span>{inst.members} 成员</span>
                        <span>·</span>
                        <span>{inst.papers} 论文</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="code" className="space-y-4 mt-6">
          {favorites.code.map((repo) => (
            <Card key={repo.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">{repo.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Badge variant="outline">{repo.language}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      <span>{repo.stars.toLocaleString()} stars</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}