import React, { useCallback, useState, useRef, useEffect } from 'react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Slider } from '@/app/components/ui/slider';
import { Badge } from '@/app/components/ui/badge';
import { Input } from '@/app/components/ui/input';
import { Filter, Layers, Clock, Network, ZoomIn, ZoomOut, Maximize2, Sparkles, Loader2, Search } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { SimpleKnowledgeGraph } from '@/app/components/SimpleKnowledgeGraph';
import { PageHeader } from '@/app/components/common/PageHeader';
import { COLORS, ICON_BOX_CLASSES } from '@/app/constants/theme';

interface GraphNode {
  id: string;
  name: string;
  type: 'paper' | 'author' | 'institution' | 'code';
  year?: number;
  citations?: number;
  x?: number;
  y?: number;
}

interface GraphLink {
  source: string;
  target: string;
  type: 'authored' | 'cited' | 'affiliated' | 'implemented';
}

interface KnowledgeGraphViewerProps {
  initialQuery?: string;
}

export function KnowledgeGraphViewer({ initialQuery = '' }: KnowledgeGraphViewerProps) {
  const [timeRange, setTimeRange] = useState([2020]);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [layoutType, setLayoutType] = useState('force');
  const [query, setQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [graphData, setGraphData] = useState({
    nodes: [] as GraphNode[],
    links: [] as GraphLink[]
  });
  const graphRef = useRef<any>();

  // 当initialQuery变化时，自动生成图谱
  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      handleGenerateGraph(initialQuery);
    }
  }, [initialQuery]);

  const handleGenerateGraph = async (searchQuery: string) => {
    setLoading(true);
    // 模拟异步请求
    setTimeout(() => {
      const data = {
        nodes: [
          { id: '1', name: 'McDonald et al.', type: 'author' as const },
          { id: '2', name: 'Deep Learning in NLP', type: 'paper' as const, year: 2023, citations: 245 },
          { id: '3', name: 'Stanford NLP Lab', type: 'institution' as const },
          { id: '4', name: 'Transformer Architecture', type: 'paper' as const, year: 2022, citations: 1203 },
          { id: '5', name: 'BERT Implementation', type: 'code' as const },
          { id: '6', name: 'GPT-3 Analysis', type: 'paper' as const, year: 2023, citations: 567 },
          { id: '7', name: 'OpenAI Research', type: 'institution' as const },
          { id: '8', name: 'Brown et al.', type: 'author' as const },
        ],
        links: [
          { source: '1', target: '2', type: 'authored' as const },
          { source: '1', target: '3', type: 'affiliated' as const },
          { source: '2', target: '4', type: 'cited' as const },
          { source: '4', target: '5', type: 'implemented' as const },
          { source: '8', target: '6', type: 'authored' as const },
          { source: '8', target: '7', type: 'affiliated' as const },
          { source: '6', target: '4', type: 'cited' as const },
        ]
      };
      setGraphData(data);
      setLoading(false);
    }, 1000);
  };

  const getNodeColor = (node: GraphNode) => {
    const colors = {
      paper: '#4A90E2',
      author: '#50C878',
      institution: '#E27A4A',
      code: '#F39C12'
    };
    return colors[node.type];
  };

  const handleNodeClick = useCallback((node: any) => {
    setSelectedNode(node);
  }, []);

  const handleZoomIn = () => {
    if (graphRef.current) {
      graphRef.current.zoom(1.5);
    }
  };

  const handleZoomOut = () => {
    if (graphRef.current) {
      graphRef.current.zoom(0.667);
    }
  };

  const handleMaximize = () => {
    if (graphRef.current) {
      graphRef.current.zoom(1);
    }
  };

  return (
    <div className="flex h-full gap-4 p-6 bg-[#F8F9FA]">
      {/* 主图谱区域 */}
      <div className="flex-1 flex flex-col gap-4">
        {/* 页面标题 */}
        <PageHeader
          icon={Network}
          title="知识图谱浏览器"
          subtitle="可视化探索学术知识网络"
        />

        {/* 搜索和生成区域 */}
        <Card className="p-4 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center gap-3">
            <div className={ICON_BOX_CLASSES}>
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1 flex items-center gap-2">
              <Input
                placeholder="输入研究主题，AI将生成知识图谱..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && query.trim() && handleGenerateGraph(query)}
                className="flex-1"
                disabled={loading}
              />
              <Button 
                onClick={() => handleGenerateGraph(query)}
                disabled={loading || !query.trim()}
                className="bg-[#0F3B6C]"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    生成中...
                  </>
                ) : (
                  <>
                    <Network className="mr-2 h-4 w-4" />
                    生成图谱
                  </>
                )}
              </Button>
            </div>
          </div>
          {query && !loading && graphData.nodes.length > 0 && (
            <div className="mt-2 text-sm text-muted-foreground">
              已为主题 "<span className="font-semibold text-[#0F3B6C]">{query}</span>" 生成知识图谱
            </div>
          )}
        </Card>

        {/* 控制面板 */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                筛选
              </Button>
              <Select onValueChange={setLayoutType} value={layoutType}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="布局">
                    {layoutType === 'force' && '力导向'}
                    {layoutType === 'circular' && '圆形'}
                    {layoutType === 'radial' && '径向'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="force">力导向</SelectItem>
                  <SelectItem value="circular">圆形</SelectItem>
                  <SelectItem value="radial">径向</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">时间范围:</span>
                <div className="w-48">
                  <Slider
                    value={timeRange}
                    onValueChange={setTimeRange}
                    min={2015}
                    max={2024}
                    step={1}
                  />
                </div>
                <span className="text-sm font-medium">{timeRange[0]}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                <Network className="mr-1 h-3 w-3" />
                {graphData.nodes.length} 节点
              </Badge>
            </div>
          </div>
        </Card>

        {/* 图谱可视化 */}
        {graphData.nodes.length > 0 ? (
          <Card className="flex-1 bg-slate-50 relative overflow-hidden">
            {loading && (
              <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                <div className="text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-[#0F3B6C] mx-auto mb-4" />
                  <p className="text-sm font-medium">正在生成知识图谱...</p>
                  <p className="text-xs text-muted-foreground mt-1">AI正在分析并抓取相关资源</p>
                </div>
              </div>
            )}
            <SimpleKnowledgeGraph
              nodes={graphData.nodes}
              links={graphData.links}
              onNodeClick={handleNodeClick}
            />
          </Card>
        ) : (
          <Card className="flex-1 bg-slate-50 flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="h-24 w-24 bg-gradient-to-br from-[#0F3B6C] to-[#4A2E9E] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Network className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">开始探索知识图谱</h3>
              <p className="text-muted-foreground mb-6">
                输入研究主题，AI将自动抓取相关的论文、学者、代码和机构信息，生成可视化知识图谱
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-[#0F3B6C] hover:text-white hover:border-[#0F3B6C] transition-colors"
                  onClick={() => {
                    setQuery('Transformer 架构');
                    handleGenerateGraph('Transformer 架构');
                  }}
                >
                  Transformer 架构
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-[#0F3B6C] hover:text-white hover:border-[#0F3B6C] transition-colors"
                  onClick={() => {
                    setQuery('BERT 预训练模型');
                    handleGenerateGraph('BERT 预训练模型');
                  }}
                >
                  BERT 预训练模型
                </Badge>
                <Badge
                  variant="outline"
                  className="cursor-pointer hover:bg-[#0F3B6C] hover:text-white hover:border-[#0F3B6C] transition-colors"
                  onClick={() => {
                    setQuery('深度学习计算机视觉');
                    handleGenerateGraph('深度学习计算机视觉');
                  }}
                >
                  计算机视觉
                </Badge>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* 节点详情面板 */}
      {selectedNode && (
        <Card className="w-80 p-4">
          <h3 className="font-semibold mb-4">节点详情</h3>
          <div className="space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">名称</div>
              <div className="font-medium">{selectedNode.name}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-1">类型</div>
              <Badge variant="outline">
                {selectedNode.type === 'paper' && '文献'}
                {selectedNode.type === 'author' && '人员'}
                {selectedNode.type === 'institution' && '机构'}
                {selectedNode.type === 'code' && '代码'}
              </Badge>
            </div>
            {selectedNode.year && (
              <div>
                <div className="text-sm text-muted-foreground mb-1">年份</div>
                <div>{selectedNode.year}</div>
              </div>
            )}
            {selectedNode.citations && (
              <div>
                <div className="text-sm text-muted-foreground mb-1">引用次数</div>
                <div>{selectedNode.citations}</div>
              </div>
            )}
            <div className="pt-4 space-y-2">
              <Button className="w-full" size="sm">添加到私有图谱</Button>
              <Button className="w-full" variant="outline" size="sm">总结</Button>
              <Button className="w-full" variant="outline" size="sm">探索相关</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}