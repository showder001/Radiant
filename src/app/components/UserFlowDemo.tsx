import React, { useState } from 'react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ArrowRight, Play, CheckCircle, Workflow } from 'lucide-react';
import { PageHeader } from '@/app/components/common/PageHeader';

export function UserFlowDemo() {
  const [activeFlow, setActiveFlow] = useState<'research' | 'review' | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const flows = {
    research: {
      title: '场景一：调研新方向',
      description: '从搜索到知识图谱展开的完整流程',
      steps: [
        {
          title: '仪表盘搜索',
          description: '在搜索栏输入"介绍一下 McDonald 的研究方向"',
          visual: '🔍 自然语言搜索框',
          action: '输入问题'
        },
        {
          title: '跳转知识图谱',
          description: '系统自动切换到知识图谱浏览器',
          visual: '🌐 图谱可视化界面',
          action: '自动跳转'
        },
        {
          title: '图谱动态展开',
          description: '相关节点高亮显示，McDonald 的研究网络展开',
          visual: '✨ 节点高亮与动画',
          action: '图谱展开'
        },
        {
          title: '智能总结',
          description: '右侧侧边栏自动生成文本总结',
          visual: '💬 AI 助手回复',
          action: '生成总结'
        },
        {
          title: '建议操作',
          description: '侧边栏询问："是否需要关注竞争对手？"',
          visual: '🎯 智能建议按钮',
          action: '提供建议'
        }
      ]
    },
    review: {
      title: '场景二：论文打磨',
      description: '使用模拟审稿功能优化论文',
      steps: [
        {
          title: '打开论文',
          description: '在论文工作台打开待修改的论文',
          visual: '📄 论文编辑器',
          action: '加载文档'
        },
        {
          title: '启动审稿',
          description: '点击右侧"模拟审稿"按钮',
          visual: '🔘 模拟审稿按钮',
          action: '点击按钮'
        },
        {
          title: '选择审稿人',
          description: '侧边栏显示审稿人A、B的头像和画像',
          visual: '👤 审稿人卡片',
          action: '查看选项'
        },
        {
          title: '查看意见',
          description: '选择审稿人A，系统生成详细审稿意见',
          visual: '📝 审稿意见列表',
          action: '生成意见'
        },
        {
          title: '应用修改',
          description: '点击"应用修改"，编辑器标记文本并提供建议',
          visual: '✏️ 文本标记',
          action: '插入建议'
        }
      ]
    }
  };

  const handleStartFlow = (flow: 'research' | 'review') => {
    setActiveFlow(flow);
    setCurrentStep(0);
  };

  const handleNextStep = () => {
    if (activeFlow && currentStep < flows[activeFlow].steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleReset = () => {
    setActiveFlow(null);
    setCurrentStep(0);
  };

  if (!activeFlow) {
    return (
      <div className="space-y-6 p-6">
        <PageHeader
          icon={Workflow}
          title="用户流程演示"
          subtitle="选择一个典型场景,查看 Radiant 的完整交互流程"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleStartFlow('research')}>
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">{flows.research.title}</h3>
              <p className="text-sm text-muted-foreground">{flows.research.description}</p>
            </div>
            <div className="space-y-2 mb-4">
              {flows.research.steps.map((step, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <div className="h-6 w-6 rounded-full bg-[#0F3B6C] text-white flex items-center justify-center text-xs">
                    {i + 1}
                  </div>
                  <span>{step.title}</span>
                </div>
              ))}
            </div>
            <Button className="w-full bg-[#0F3B6C]">
              <Play className="mr-2 h-4 w-4" />
              开始演示
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleStartFlow('review')}>
            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2">{flows.review.title}</h3>
              <p className="text-sm text-muted-foreground">{flows.review.description}</p>
            </div>
            <div className="space-y-2 mb-4">
              {flows.review.steps.map((step, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <div className="h-6 w-6 rounded-full bg-[#4A2E9E] text-white flex items-center justify-center text-xs">
                    {i + 1}
                  </div>
                  <span>{step.title}</span>
                </div>
              ))}
            </div>
            <Button className="w-full bg-[#4A2E9E]">
              <Play className="mr-2 h-4 w-4" />
              开始演示
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const flow = flows[activeFlow];
  const step = flow.steps[currentStep];

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-1">{flow.title}</h1>
          <p className="text-muted-foreground">{flow.description}</p>
        </div>
        <Button variant="outline" onClick={handleReset}>
          返回选择
        </Button>
      </div>

      {/* 进度指示器 */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          {flow.steps.map((s, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                    i < currentStep
                      ? 'bg-green-500 text-white'
                      : i === currentStep
                      ? 'bg-[#0F3B6C] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {i < currentStep ? <CheckCircle className="h-6 w-6" /> : i + 1}
                </div>
                <span className="text-xs mt-2 text-center max-w-[80px]">{s.title}</span>
              </div>
              {i < flow.steps.length - 1 && (
                <div className={`flex-1 h-1 mx-2 ${i < currentStep ? 'bg-green-500' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </Card>

      {/* 当前步骤详情 */}
      <Card className="p-8">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{step.visual}</div>
          <Badge className="mb-4">{step.action}</Badge>
          <h2 className="text-2xl font-bold mb-2">第 {currentStep + 1} 步: {step.title}</h2>
          <p className="text-lg text-muted-foreground">{step.description}</p>
        </div>

        <div className="flex justify-center gap-4">
          {currentStep > 0 && (
            <Button variant="outline" onClick={() => setCurrentStep(currentStep - 1)}>
              上一步
            </Button>
          )}
          {currentStep < flow.steps.length - 1 ? (
            <Button className="bg-[#0F3B6C]" onClick={handleNextStep}>
              下一步
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button className="bg-green-600" onClick={handleReset}>
              <CheckCircle className="mr-2 h-4 w-4" />
              完成演示
            </Button>
          )}
        </div>
      </Card>

      {/* 步骤说明 */}
      <Card className="p-6">
        <h3 className="font-semibold mb-3">流程说明</h3>
        <div className="space-y-2">
          {flow.steps.map((s, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg ${
                i === currentStep ? 'bg-blue-50 border-l-4 border-[#0F3B6C]' : 'bg-gray-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center text-xs font-semibold">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{s.title}</div>
                  <div className="text-sm text-muted-foreground">{s.description}</div>
                </div>
                {i <= currentStep && <CheckCircle className="h-5 w-5 text-green-500" />}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}