import React, { useRef, useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import { Upload, FileText, UserCheck, CheckCircle2, AlertCircle, Lightbulb, ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/app/components/common/PageHeader';
import { COLORS } from '@/app/constants/theme';

interface ReviewPageProps {
  onFileUpload: () => void;
}

type ReviewStep = 'upload' | 'selectReviewer' | 'reviewing' | 'results';

interface Reviewer {
  id: string;
  name: string;
  avatar: string;
  expertise: string;
  strictness: string;
  style: string;
  description: string;
  institution: string;
  color: string;
}

interface ReviewComment {
  id: string;
  text: string;
  originalText: string;
  suggestion: string;
  type: 'grammar' | 'clarity' | 'methodology' | 'structure';
  severity: 'high' | 'medium' | 'low';
}

export function ReviewPage({ onFileUpload }: ReviewPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentStep, setCurrentStep] = useState<ReviewStep>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedReviewer, setSelectedReviewer] = useState<Reviewer | null>(null);
  const [reviewComments, setReviewComments] = useState<ReviewComment[]>([]);

  const reviewers: Reviewer[] = [
    {
      id: '1',
      name: '审稿人 A',
      avatar: 'A',
      expertise: 'NLP, 机器学习',
      strictness: '严格',
      style: '注重理论深度',
      description: '资深教授，关注理论创新和严谨性',
      institution: 'Stanford University',
      color: '#FF6B6B'
    },
    {
      id: '2',
      name: '审稿人 B',
      avatar: 'B',
      expertise: '深度学习, 计算机视觉',
      strictness: '温和',
      style: '注重实用性',
      description: '工业界专家，关注实际应用价值',
      institution: 'Google Research',
      color: '#4ECDC4'
    },
    {
      id: '3',
      name: '审稿人 C',
      avatar: 'C',
      expertise: '强化学习, 优化算法',
      strictness: '中等',
      style: '平衡理论与应用',
      description: '年轻学者，追求创新与实用的平衡',
      institution: 'MIT CSAIL',
      color: '#95E1D3'
    }
  ];

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
      setCurrentStep('selectReviewer');
    }
  };

  const handleSelectReviewer = (reviewer: Reviewer) => {
    setSelectedReviewer(reviewer);
    setCurrentStep('reviewing');
    
    // 模拟审稿过程
    setTimeout(() => {
      generateReviewComments(reviewer);
      setCurrentStep('results');
    }, 3000);
  };

  const generateReviewComments = (reviewer: Reviewer) => {
    const comments: ReviewComment[] = [
      {
        id: '1',
        text: '论文的摘要部分过于简短',
        originalText: 'We propose a new method...',
        suggestion: '建议扩展摘要，增加研究背景、主要贡献和实验结果的简要说明，使读者能够快速了解论文的核心价值。',
        type: 'structure',
        severity: 'high'
      },
      {
        id: '2',
        text: '实验部分缺少消融实验',
        originalText: 'Our experiments show...',
        suggestion: '建议增加消融实验(Ablation Study)，分析各个模块对最终性能的贡献，这将大大增强论文的说服力。',
        type: 'methodology',
        severity: 'high'
      },
      {
        id: '3',
        text: '图表说明不够清晰',
        originalText: 'Figure 1 shows the results',
        suggestion: '建议在图表标题中明确说明实验设置、对比基线和主要发现，避免读者需要反复查阅正文。',
        type: 'clarity',
        severity: 'medium'
      },
      {
        id: '4',
        text: '部分术语使用不一致',
        originalText: 'neural network / NN / network',
        suggestion: '建议统一术语使用，在首次出现时给出全称和缩写，后续保持一致。',
        type: 'grammar',
        severity: 'low'
      },
      {
        id: '5',
        text: '相关工作讨论不够充分',
        originalText: 'Recent works have...',
        suggestion: '建议扩展相关工作部分，明确指出本研究与现有方法的区别和优势，突出创新点。',
        type: 'structure',
        severity: 'medium'
      }
    ];
    
    setReviewComments(comments);
  };

  const handleReset = () => {
    setCurrentStep('upload');
    setSelectedFile(null);
    setSelectedReviewer(null);
    setReviewComments([]);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return '';
    }
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case 'high': return '重要';
      case 'medium': return '中等';
      case 'low': return '建议';
      default: return '';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'grammar': return '语法';
      case 'clarity': return '清晰度';
      case 'methodology': return '方法论';
      case 'structure': return '结构';
      default: return '';
    }
  };

  return (
    <div className="h-full overflow-auto bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <PageHeader 
          icon={FileText}
          title="AI 模拟审稿"
          subtitle="上传您的学术论文，获得专业的AI审稿意见"
        />

        {/* 步骤 1: 上传文件 */}
        {currentStep === 'upload' && (
          <Card className="border-2 border-dashed border-[#0F3B6C]/30 hover:border-[#0F3B6C] transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Upload className="h-5 w-5 text-[#0F3B6C]" />
                上传论文文件
              </CardTitle>
              <CardDescription className="text-sm">
                支持 PDF、Word、LaTeX 等格式，文件大小不超过 10MB
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6 py-12">
              <div className="w-20 h-20 rounded-full bg-[#0F3B6C]/10 flex items-center justify-center">
                <Upload className="h-10 w-10 text-[#0F3B6C]" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">
                  点击下方按钮选择文件，或将文件拖放到此处
                </p>
              </div>
              <Button 
                size="default"
                className="bg-[#0F3B6C] hover:bg-[#0a2945]"
                onClick={handleUploadClick}
              >
                <Upload className="mr-2 h-4 w-4" />
                选择文件上传
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx,.tex"
                onChange={handleFileChange}
              />
            </CardContent>
          </Card>
        )}

        {/* 步骤 2: 选择审稿人 */}
        {currentStep === 'selectReviewer' && (
          <>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">已上传文件</h3>
                <p className="text-sm text-muted-foreground">{selectedFile?.name}</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleReset}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                重新选择
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-[#0F3B6C]" />
                  选择审稿人风格
                </CardTitle>
                <CardDescription>
                  不同审稿人有不同的审稿风格和侧重点，请根据需求选择
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {reviewers.map(reviewer => (
                    <Card 
                      key={reviewer.id}
                      className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-[#0F3B6C]"
                      onClick={() => handleSelectReviewer(reviewer)}
                    >
                      <CardContent className="pt-6">
                        <div className="flex flex-col items-center text-center space-y-3">
                          <Avatar className="h-16 w-16" style={{ backgroundColor: reviewer.color }}>
                            <AvatarFallback className="text-white text-xl font-bold" style={{ backgroundColor: reviewer.color }}>
                              {reviewer.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold">{reviewer.name}</h4>
                            <p className="text-xs text-muted-foreground">{reviewer.institution}</p>
                          </div>
                          <div className="space-y-2 w-full">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">专业领域:</span>
                              <Badge variant="outline" className="text-xs">{reviewer.expertise.split(',')[0]}</Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">严格程度:</span>
                              <Badge variant="outline" className="text-xs">{reviewer.strictness}</Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">审稿风格:</span>
                              <span className="text-xs">{reviewer.style}</span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">{reviewer.description}</p>
                          <Button 
                            className="w-full bg-[#0F3B6C] hover:bg-[#0a2945]"
                            size="sm"
                          >
                            选择此审稿人
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* 步骤 3: 审稿进行中 */}
        {currentStep === 'reviewing' && (
          <Card>
            <CardContent className="flex flex-col items-center gap-6 py-16">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-[#0F3B6C]/10 flex items-center justify-center animate-pulse">
                  <FileText className="h-12 w-12 text-[#0F3B6C]" />
                </div>
                <div className="absolute -top-2 -right-2">
                  <Avatar className="h-12 w-12 border-4 border-white" style={{ backgroundColor: selectedReviewer?.color }}>
                    <AvatarFallback className="text-white font-bold" style={{ backgroundColor: selectedReviewer?.color }}>
                      {selectedReviewer?.avatar}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold">AI 正在审稿中...</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedReviewer?.name} 正在仔细审阅您的论文
                </p>
                <p className="text-xs text-muted-foreground">
                  预计需要 3 秒钟完成审稿
                </p>
              </div>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-[#0F3B6C] animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-[#0F3B6C] animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-[#0F3B6C] animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 步骤 4: 审稿结果 */}
        {currentStep === 'results' && (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10" style={{ backgroundColor: selectedReviewer?.color }}>
                  <AvatarFallback className="text-white font-bold" style={{ backgroundColor: selectedReviewer?.color }}>
                    {selectedReviewer?.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{selectedReviewer?.name} 的审稿意见</h3>
                  <p className="text-sm text-muted-foreground">共发现 {reviewComments.length} 条意见</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleReset}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                重新审稿
              </Button>
            </div>

            {/* 统计卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">重要问题</p>
                      <p className="text-2xl font-bold text-red-600">
                        {reviewComments.filter(c => c.severity === 'high').length}
                      </p>
                    </div>
                    <AlertCircle className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">中等问题</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {reviewComments.filter(c => c.severity === 'medium').length}
                      </p>
                    </div>
                    <AlertCircle className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">建议优化</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {reviewComments.filter(c => c.severity === 'low').length}
                      </p>
                    </div>
                    <Lightbulb className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 详细意见列表 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#0F3B6C]" />
                  详细审稿意见
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-4">
                    {reviewComments.map((comment, index) => (
                      <Card key={comment.id} className={`border-l-4 ${getSeverityColor(comment.severity)}`}>
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className={getSeverityColor(comment.severity)}>
                                  {getSeverityLabel(comment.severity)}
                                </Badge>
                                <Badge variant="outline">
                                  {getTypeLabel(comment.type)}
                                </Badge>
                              </div>
                              <span className="text-xs text-muted-foreground">#{index + 1}</span>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold text-sm mb-2">{comment.text}</h4>
                              <div className="space-y-2 text-sm">
                                <div className="bg-gray-50 p-3 rounded">
                                  <p className="text-xs text-muted-foreground mb-1">原文片段:</p>
                                  <p className="font-mono text-xs">{comment.originalText}</p>
                                </div>
                                <div className="bg-blue-50 p-3 rounded border border-blue-200">
                                  <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                                    <Lightbulb className="h-3 w-3" />
                                    修改建议:
                                  </p>
                                  <p className="text-xs">{comment.suggestion}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}