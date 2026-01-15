import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { 
  Send, 
  Sparkles, 
  Loader2, 
  FileText,
  Upload,
  UserCheck
} from 'lucide-react';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  relatedQuestions?: string[];
  reviewers?: any[];
  fileInfo?: {
    name: string;
    size: string;
  };
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  timestamp: Date;
  type?: 'chat' | 'review';
}

interface DashboardProps {
  userToken?: string;
  onGenerateKnowledgeGraph?: (query: string) => void;
  onNavigate?: (view: string) => void;
  fileUploadTrigger?: number;
  conversations: Conversation[];
  setConversations: (conversations: Conversation[]) => void;
  currentConversationId: string | null;
  setCurrentConversationId: (id: string | null) => void;
  onFileProcessed?: () => void;
}

export function Dashboard({ 
  userToken, 
  onGenerateKnowledgeGraph, 
  onNavigate, 
  fileUploadTrigger,
  conversations,
  setConversations,
  currentConversationId,
  setCurrentConversationId,
  onFileProcessed
}: DashboardProps) {
  
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [showReviewMode, setShowReviewMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previousTriggerRef = useRef<number>(0);

  const currentConversation = conversations.find(c => c.id === currentConversationId);

  // Reset local state when conversation changes
  useEffect(() => {
    if (!currentConversationId) {
      setInputValue('');
      setShowReviewMode(false);
    } else {
      const conv = conversations.find(c => c.id === currentConversationId);
      if (conv) {
        setShowReviewMode(conv.type === 'review');
      }
    }
  }, [currentConversationId, conversations]);

  // 监听外部文件上传触发
  useEffect(() => {
    // 只有当trigger值真正变化时才执行，避免重复触发
    if (fileUploadTrigger && fileUploadTrigger > 0 && fileUploadTrigger !== previousTriggerRef.current) {
      previousTriggerRef.current = fileUploadTrigger;
      handleFileUploadFromReview();
    }
  }, [fileUploadTrigger]);

  const handleFileUploadFromReview = () => {
    // 从审稿页面返回后，创建一个审稿对话
    setShowReviewMode(true);
    
    const fileMessage: Message = {
      role: 'system',
      content: '已接收到您上传的论文文件',
      timestamp: new Date(),
      fileInfo: {
        name: 'research_paper.pdf',
        size: '2.4 MB'
      }
    };

    // 创建新的审稿对话
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: '论文审稿 - ' + new Date().toLocaleDateString(),
      type: 'review',
      messages: [fileMessage],
      timestamp: new Date()
    };
    
    setConversations([newConversation, ...conversations]);
    setCurrentConversationId(newConversation.id);

    // 模拟AI生成审稿人选项
    setTimeout(() => {
      const reviewerMessage: Message = {
        role: 'assistant',
        content: '文件已成功上传！我为您准备了两位审稿人，请选择其中一位开始审稿：',
        timestamp: new Date(),
        reviewers: [
          {
            id: 'reviewer-a',
            name: '审稿人 A',
            avatar: '👨‍🔬',
            expertise: '深度学习、自然语言处理',
            style: '严格且注重技术细节',
            institution: 'MIT CSAIL'
          },
          {
            id: 'reviewer-b',
            name: '审稿人 B',
            avatar: '👩‍🎓',
            expertise: '机器学习、计算机视觉',
            style: '关注创新性和实用价值',
            institution: 'Stanford AI Lab'
          }
        ]
      };

      setConversations(prevConvs => 
        prevConvs.map(conv => 
          conv.id === newConversation.id
            ? { ...conv, messages: [...conv.messages, reviewerMessage] }
            : conv
        )
      );
      
      // 通知App.tsx文件已处理完成
      if (onFileProcessed) {
        onFileProcessed();
      }
    }, 1000);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || loading) return;

    const userMessage: Message = {
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    // 如果没有当前对话，创建新对话
    if (!currentConversationId) {
      const newConversation: Conversation = {
        id: Date.now().toString(),
        title: inputValue.slice(0, 30) + (inputValue.length > 30 ? '...' : ''),
        type: showReviewMode ? 'review' : 'chat',
        messages: [userMessage],
        timestamp: new Date()
      };
      setConversations([newConversation, ...conversations]);
      setCurrentConversationId(newConversation.id);
      
      // Simulate AI Response for new conversation
      setInputValue('');
      setLoading(true);
      setTimeout(() => {
        const assistantMessage: Message = {
          role: 'assistant',
          content: generateAIResponse(inputValue, showReviewMode),
          timestamp: new Date(),
          relatedQuestions: showReviewMode ? undefined : generateRelatedQuestions(inputValue)
        };
        
        // Update the new conversation in the list
        setConversations([
          { ...newConversation, messages: [...newConversation.messages, assistantMessage] },
          ...conversations
        ]);
        setLoading(false);
      }, 1500);

    } else {
      // 更新现有对话
      const updatedConversations = conversations.map(conv => 
        conv.id === currentConversationId
          ? { ...conv, messages: [...conv.messages, userMessage], timestamp: new Date() }
          : conv
      );
      setConversations(updatedConversations);
      
      setInputValue('');
      setLoading(true);

      // 模拟AI回复
      setTimeout(() => {
        const assistantMessage: Message = {
          role: 'assistant',
          content: generateAIResponse(inputValue, showReviewMode),
          timestamp: new Date(),
          relatedQuestions: showReviewMode ? undefined : generateRelatedQuestions(inputValue)
        };

        setConversations(conversations.map(conv => 
          conv.id === currentConversationId
            ? { ...conv, messages: [...conv.messages, userMessage, assistantMessage] }
            : conv
        ));
        setLoading(false);
      }, 1500);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 创建新的审稿对话
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: `审稿：${file.name}`,
      type: 'review',
      messages: [
        {
          role: 'system',
          content: `已上传文档：${file.name}`,
          timestamp: new Date(),
          fileInfo: {
            name: file.name,
            size: (file.size / 1024).toFixed(2) + ' KB'
          }
        }
      ],
      timestamp: new Date()
    };

    setConversations([newConversation, ...conversations]);
    setCurrentConversationId(newConversation.id);
    setShowReviewMode(true);

    // 模拟生成审稿人列表
    setTimeout(() => {
      const reviewersMessage: Message = {
        role: 'assistant',
        content: '我已为您匹配了以下审稿人，请选择一位进行模拟审稿：',
        timestamp: new Date(),
        reviewers: [
          {
            id: 1,
            name: 'Prof. Andrew Ng',
            institution: 'Stanford University',
            expertise: '深度学习、机器学习',
            hIndex: 186,
            avatar: '👨‍🏫',
            style: '注重实用性和工程实现，关注算法的可扩展性'
          },
          {
            id: 2,
            name: 'Prof. Yann LeCun',
            institution: 'NYU & Meta',
            expertise: '卷积神经网络、计算机视觉',
            hIndex: 169,
            avatar: '👨‍🔬',
            style: '理论深度强，关注模型的数学基础和创新性'
          },
          {
            id: 3,
            name: 'Prof. Yoshua Bengio',
            institution: 'University of Montreal',
            expertise: '深度学习、表示学习',
            hIndex: 172,
            avatar: '👨‍💼',
            style: '注重理论贡献，强调方法的普适性和科学严谨性'
          }
        ]
      };

      setConversations(prev => prev.map(conv => 
        conv.id === newConversation.id
          ? { ...conv, messages: [...conv.messages, reviewersMessage] }
          : conv
      ));
    }, 1000);
  };

  const handleSelectReviewer = (reviewer: any) => {
    setLoading(true);

    setTimeout(() => {
      const reviewMessage: Message = {
        role: 'assistant',
        content: generateReviewComments(reviewer),
        timestamp: new Date(),
        relatedQuestions: [
          '如何改进实验部分？',
          '相关工作部分还需要补充什么？',
          '结论部分如何强化？'
        ]
      };

      setConversations(prev => prev.map(conv => 
        conv.id === currentConversationId
          ? { ...conv, messages: [...conv.messages, reviewMessage] }
          : conv
      ));
      setLoading(false);

      // 同时在侧边栏显示
      if (onGenerateKnowledgeGraph) {
        onGenerateKnowledgeGraph(reviewMessage.content);
      }
    }, 2000);
  };

  const generateReviewComments = (reviewer: any): string => {
    return `## ${reviewer.name} 的审稿意见\n\n### 总体评价\n\n本文研究主题具有一定的创新性和实用价值，但在以下几个方面还需要改进：\n\n### 主要问题\n\n**1. 方法论部分**\n- 建议补充更详细的算法伪代码\n- 需要说明为什么选择当前的模型架构\n- 参数设置的依据不够充分\n\n**2. 实验设计**\n- 基线方法选择不够全面，建议增加最新的SOTA方法对比\n- 消融实验需要更系统，分析每个组件的贡献\n- 统计显著性检验缺失\n\n**3. 结果分析**\n- 对于失败案例的分析不足\n- 需要补充可视化结果\n- 模型的局限性讨论不够深入\n\n### 具体修改建议\n\n📝 **第3.2节**：建议将公式(5)的推导过程补充完整\n\n📊 **表2**：建议添加标准差，并进行显著性检验\n\n🖼️ **图4**：可视化结果需要更清晰的标注\n\n### 优点\n\n✅ 问题定义清晰\n✅ 写作流畅易懂\n✅ 实验结果较为充分\n\n### 评分建议\n\n- **技术质量**: 6/10\n- **新颖性**: 7/10\n- **实验充分性**: 5/10\n- **写作质量**: 8/10\n\n**总体推荐**: Weak Accept (需要按照意见修改后重审)\n\n---\n\n💡 您可以点击右侧侧边栏查看更详细的修改建议，或继续向我提问。`;
  };

  const generateAIResponse = (question: string, isReviewMode: boolean): string => {
    if (isReviewMode) {
      return '收到您的问题，我会基于之前的审稿意见为您提供更详细的建议...';
    }

    // 简单的响应生成逻辑
    if (question.toLowerCase().includes('transformer')) {
      return 'Transformer是一种基于自注意力机制的深度学习架构，在自然语言处理领域取得了巨大成功。它的核心创新在于完全依赖注意力机制，摒弃了传统的循环和卷积结构。\n\n主要组成部分：\n1. 编码器-解码器架构\n2. 多头自注意力层\n3. 位置编码\n4. 残差连接和层归一化\n\n如果您想深入了解，我可以为您生成相关的知识图谱，展示Transformer与相关技术的关系。';
    } else if (question.toLowerCase().includes('bert')) {
      return 'BERT（Bidirectional Encoder Representations from Transformers）是Google在2018年提出的预训练语言模型。它的主要特点是：\n\n1. **双向编码**：同时考虑上下文信息\n2. **掩码语言模型**：随机遮蔽部分词汇进行预训练\n3. **下一句预测**：学习句子间的关系\n\nBERT在多个NLP任务上刷新了记录，开启了预训练-微调的范式。';
    } else if (question.toLowerCase().includes('论文') || question.toLowerCase().includes('摘要')) {
      return '撰写高质量学术论文摘要的关键要素：\n\n1. **背景与动机**：简要说明研究背景和重要性\n2. **问题陈述**：明确指出要解决的具体问题\n3. **方法概述**：简述采用的研究方法或技术\n4. **主要发现**：突出最重要的研究结果\n5. **结论与意义**：说明研究的学术价值和实际应用\n\n建议长度：150-250词，语言简洁准确，避免使用缩写和引用。';
    }
    return `关于"${question}"的问题，我为您整理了以下信息：\n\n这是一个很好的研究方向。我建议您：\n1. 查阅相关领域的最新文献\n2. 使用知识图谱探索相关概念\n3. 参考领域内权威学者的观点\n\n您可以告诉我更具体的需求，我会提供更详细的帮助。`;
  };

  const generateRelatedQuestions = (question: string): string[] => {
    if (question.toLowerCase().includes('transformer')) {
      return [
        '什么是自注意力机制？',
        'Transformer与RNN有什么区别？',
        'BERT和GPT都基于Transformer吗？'
      ];
    } else if (question.toLowerCase().includes('bert')) {
      return [
        'BERT的预训练任务有哪些？',
        '如何微调BERT模型？',
        'BERT与GPT的主要区别是什么？'
      ];
    } else if (question.toLowerCase().includes('论文')) {
      return [
        '如何撰写论文的引言部分？',
        '学术论文的结构应该如何安排？',
        '如何提高论文的引用率？'
      ];
    }
    return [
      '能否提供更多相关资料？',
      '这个领域有哪些经典论文？',
      '如何在实践中应用这些知识？'
    ];
  };

  const handleStartReview = () => {
    setShowReviewMode(true);
    fileInputRef.current?.click();
  };

  return (
    <div className="h-full flex flex-col bg-[#F8F9FA]">
      {/* 隐藏的文件上传input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* 头部 */}
      <div className="h-16 bg-white border-b px-6 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-gradient-to-br from-[#0F3B6C] to-[#4A2E9E] rounded-lg flex items-center justify-center">
            {showReviewMode ? <FileText className="h-4 w-4 text-white" /> : <Sparkles className="h-4 w-4 text-white" />}
          </div>
          <div>
            <h2 className="font-semibold">{showReviewMode ? '模拟审稿' : '智能协助助手'}</h2>
            <p className="text-xs text-muted-foreground">
              {showReviewMode ? '基于真实学者背景的智能审稿' : '为您的学术研究提供智能支持'}
            </p>
          </div>
        </div>
        {showReviewMode && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mr-2 h-4 w-4" />
            重新上传
          </Button>
        )}
      </div>

      {/* 对话内容区 */}
      <ScrollArea className="flex-1 px-6">
        {currentConversation && currentConversation.messages.length > 0 ? (
          <div className="max-w-4xl mx-auto py-6 space-y-6">
            {currentConversation.messages.map((message, index) => (
              <div key={index}>
                {/* 系统消息（件上传） */}
                {message.role === 'system' && message.fileInfo && (
                  <div className="flex justify-center">
                    <Card className="px-4 py-3 bg-blue-50 border-[#0F3B6C]">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-[#0F3B6C] rounded-lg flex items-center justify-center">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-medium">{message.fileInfo.name}</div>
                          <div className="text-xs text-muted-foreground">{message.fileInfo.size}</div>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}

                {/* 用户消息 */}
                {message.role === 'user' && (
                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl px-4 py-3 bg-[#0F3B6C] text-white">
                      <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                      <div className="text-xs mt-2 text-blue-100">
                        {message.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                )}

                {/* AI消息 */}
                {message.role === 'assistant' && (
                  <>
                    <div className="flex justify-start">
                      <div className="max-w-[80%] rounded-2xl px-4 py-3 bg-white border shadow-sm">
                        <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                        <div className="text-xs mt-2 text-muted-foreground">
                          {message.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>

                    {/* 审稿人选择卡片 */}
                    {message.reviewers && message.reviewers.length > 0 && (
                      <div className="mt-4 space-y-3">
                        {message.reviewers.map(reviewer => (
                          <Card 
                            key={reviewer.id}
                            className="p-4 cursor-pointer hover:shadow-md hover:border-[#0F3B6C] transition-all"
                            onClick={() => handleSelectReviewer(reviewer)}
                          >
                            <div className="flex items-start gap-3">
                              <div className="text-3xl">{reviewer.avatar}</div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold">{reviewer.name}</h4>
                                  <Badge variant="outline" className="text-xs">h-index: {reviewer.hIndex}</Badge>
                                </div>
                                <div className="text-sm text-muted-foreground mb-1">{reviewer.institution}</div>
                                <div className="text-xs text-muted-foreground mb-2">
                                  <span className="font-medium">研究方向：</span>{reviewer.expertise}
                                </div>
                                <div className="text-xs bg-blue-50 px-2 py-1 rounded">
                                  <span className="font-medium">审稿风格：</span>{reviewer.style}
                                </div>
                              </div>
                              <UserCheck className="h-5 w-5 text-[#0F3B6C]" />
                            </div>
                          </Card>
                        ))}
                      </div>
                    )}

                    {/* 相关问题推荐 */}
                    {message.relatedQuestions && message.relatedQuestions.length > 0 && (
                      <div className="mt-3 ml-4">
                        <div className="text-xs text-muted-foreground mb-2">💡 相关问题</div>
                        <div className="flex flex-wrap gap-2">
                          {message.relatedQuestions.map((q, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className="cursor-pointer hover:bg-[#0F3B6C] hover:text-white hover:border-[#0F3B6C] transition-colors"
                              onClick={() => setInputValue(q)}
                            >
                              {q}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}

            {/* 加载动画 */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border shadow-sm rounded-2xl px-4 py-3">
                  <Loader2 className="h-5 w-5 animate-spin text-[#0F3B6C]" />
                </div>
              </div>
            )}
          </div>
        ) : (
          // 空状态 - 展示引导
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-2xl px-6">
              <div className="h-20 w-20 bg-gradient-to-br from-[#0F3B6C] to-[#4A2E9E] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">你好！我是您的智能研究助手</h3>
              <p className="text-muted-foreground mb-8">
                我可以帮助您解答学术问题、分析论文、提供研究建议。请输入您的问题开始对话。
              </p>
              
              {/* 推荐问题 */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <Card 
                  className="p-4 cursor-pointer hover:shadow-md hover:border-[#0F3B6C] transition-all text-left"
                  onClick={() => setInputValue('介绍一下Transformer架构的核心原理')}
                >
                  <div className="text-sm font-medium mb-1">🤖 深度学习</div>
                  <div className="text-xs text-muted-foreground">介绍一下Transformer架构的核心原理</div>
                </Card>
                <Card 
                  className="p-4 cursor-pointer hover:shadow-md hover:border-[#0F3B6C] transition-all text-left"
                  onClick={() => setInputValue('如何撰写高质量的学术论文？')}
                >
                  <div className="text-sm font-medium mb-1">📝 论文写作</div>
                  <div className="text-xs text-muted-foreground">如何撰写高质量的学术论文？</div>
                </Card>
                <Card 
                  className="p-4 cursor-pointer hover:shadow-md hover:border-[#0F3B6C] transition-all text-left"
                  onClick={() => setInputValue('BERT模型的预训练方法是什么？')}
                >
                  <div className="text-sm font-medium mb-1">🔬 研究方法</div>
                  <div className="text-xs text-muted-foreground">BERT模型的预训练方法是什么？</div>
                </Card>
                <Card 
                  className="p-4 cursor-pointer hover:shadow-md hover:border-[#0F3B6C] transition-all text-left"
                  onClick={handleStartReview}
                >
                  <div className="text-sm font-medium mb-1">📄 模拟审稿</div>
                  <div className="text-xs text-muted-foreground">上传文档开始智能审稿</div>
                </Card>
              </div>
            </div>
          </div>
        )}
      </ScrollArea>

      {/* 底部输入区 */}
      <div className="border-t bg-white p-4 flex-shrink-0">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Input
              placeholder={showReviewMode ? "询问审稿相关问题..." : "输入您的问题，按 Enter 发送..."}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
              className="pr-12 h-12 text-base"
              disabled={loading}
            />
            <Button
              size="icon"
              className="absolute right-1 top-1 h-10 w-10 bg-[#0F3B6C] hover:bg-[#0a2945]"
              onClick={handleSendMessage}
              disabled={loading || !inputValue.trim()}
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </Button>
          </div>
          <div className="text-xs text-muted-foreground text-center mt-2">
            Shift + Enter 换行 · Enter 发送
          </div>
        </div>
      </div>
    </div>
  );
}