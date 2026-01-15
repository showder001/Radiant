import React from 'react';
import { Button } from '@/app/components/ui/button';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { 
  Plus, 
  MessageSquare, 
  ChevronLeft,
  ChevronRight,
  Trash2,
  Clock,
  Network,
  FolderOpen,
  Bookmark,
  Workflow,
  FileText
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/app/components/ui/tooltip';

interface Conversation {
  id: string;
  title: string;
  timestamp: Date;
  type?: 'chat' | 'review';
}

interface LeftNavigationProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  currentView: string;
  onNavigate: (view: string) => void;
  conversations?: Conversation[];
  currentConversationId?: string | null;
  onSelectConversation?: (id: string) => void;
  onDeleteConversation?: (id: string) => void;
  onNewConversation?: () => void;
  onStartReview?: () => void;
  showConversations?: boolean;
}

export function LeftNavigation({
  collapsed,
  onToggleCollapse,
  currentView,
  onNavigate,
  conversations = [],
  currentConversationId,
  onSelectConversation,
  onDeleteConversation,
  onNewConversation,
  onStartReview,
  showConversations = false
}: LeftNavigationProps) {
  
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  return (
    <TooltipProvider delayDuration={300}>
      <div className={`${collapsed ? 'w-16' : 'w-72'} bg-white border-r flex flex-col transition-all duration-300`}>
        {/* 头部 - 新对话按钮 - 所有页面都显示 */}
        <div className="p-4 border-b space-y-2">
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  size="icon"
                  className="w-full bg-[#0F3B6C] hover:bg-[#0a2945]"
                  onClick={onNewConversation}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>新对话</p>
              </TooltipContent>
            </Tooltip>
          ) : (
            <Button 
              className="w-full bg-[#0F3B6C] hover:bg-[#0a2945]"
              onClick={onNewConversation}
            >
              <Plus className="mr-2 h-4 w-4" />
              新对话
            </Button>
          )}
        </div>

        {/* 功能导航 */}
        <div className="border-b">
          <div className="p-2 space-y-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={currentView === 'dashboard' ? 'secondary' : 'ghost'}
                  className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} text-sm`}
                  onClick={() => onNavigate('dashboard')}
                >
                  <MessageSquare className={`h-4 w-4 ${collapsed ? '' : 'mr-2'}`} />
                  {!collapsed && '智能助手'}
                </Button>
              </TooltipTrigger>
              {collapsed && (
                <TooltipContent side="right">
                  <p>智能助手</p>
                </TooltipContent>
              )}
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={currentView === 'review' ? 'secondary' : 'ghost'}
                  className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} text-sm`}
                  onClick={onStartReview}
                >
                  <FileText className={`h-4 w-4 ${collapsed ? '' : 'mr-2'}`} />
                  {!collapsed && '模拟审稿'}
                </Button>
              </TooltipTrigger>
              {collapsed && (
                <TooltipContent side="right">
                  <p>模拟审稿</p>
                </TooltipContent>
              )}
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={currentView === 'graph' ? 'secondary' : 'ghost'}
                  className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} text-sm`}
                  onClick={() => onNavigate('graph')}
                >
                  <Network className={`h-4 w-4 ${collapsed ? '' : 'mr-2'}`} />
                  {!collapsed && '知识图谱'}
                </Button>
              </TooltipTrigger>
              {collapsed && (
                <TooltipContent side="right">
                  <p>知识图谱</p>
                </TooltipContent>
              )}
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={currentView === 'projects' ? 'secondary' : 'ghost'}
                  className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} text-sm`}
                  onClick={() => onNavigate('projects')}
                >
                  <FolderOpen className={`h-4 w-4 ${collapsed ? '' : 'mr-2'}`} />
                  {!collapsed && '项目管理'}
                </Button>
              </TooltipTrigger>
              {collapsed && (
                <TooltipContent side="right">
                  <p>项目管理</p>
                </TooltipContent>
              )}
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={currentView === 'favorites' ? 'secondary' : 'ghost'}
                  className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} text-sm`}
                  onClick={() => onNavigate('favorites')}
                >
                  <Bookmark className={`h-4 w-4 ${collapsed ? '' : 'mr-2'}`} />
                  {!collapsed && '收藏夹'}
                </Button>
              </TooltipTrigger>
              {collapsed && (
                <TooltipContent side="right">
                  <p>收藏夹</p>
                </TooltipContent>
              )}
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={currentView === 'demo' ? 'secondary' : 'ghost'}
                  className={`w-full ${collapsed ? 'justify-center px-0' : 'justify-start'} text-sm`}
                  onClick={() => onNavigate('demo')}
                >
                  <Workflow className={`h-4 w-4 ${collapsed ? '' : 'mr-2'}`} />
                  {!collapsed && '用户流程'}
                </Button>
              </TooltipTrigger>
              {collapsed && (
                <TooltipContent side="right">
                  <p>用户流程</p>
                </TooltipContent>
              )}
            </Tooltip>
          </div>
        </div>

        {/* 对话列表 - 仅在智能助手页面显示 */}
        {showConversations && !collapsed && (
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {conversations.map(conv => (
                <div
                  key={conv.id}
                  className={`group relative p-3 rounded-lg cursor-pointer transition-colors ${
                    currentConversationId === conv.id
                      ? 'bg-blue-50 border border-[#0F3B6C]'
                      : 'hover:bg-slate-50'
                  }`}
                  onClick={() => onSelectConversation?.(conv.id)}
                >
                  <div className="flex items-start gap-2">
                    <div className="flex-shrink-0">
                      {conv.type === 'review' ? (
                        <FileText className="h-4 w-4 mt-0.5 text-[#0F3B6C]" />
                      ) : (
                        <MessageSquare className="h-4 w-4 mt-0.5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{conv.title}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Clock className="h-3 w-3" />
                        {formatTime(conv.timestamp)}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation?.(conv.id);
                      }}
                    >
                      <Trash2 className="h-3 w-3 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}

        {/* 折叠状态下的对话指示器 */}
        {showConversations && collapsed && (
          <div className="flex-1 flex flex-col items-center justify-start pt-4 gap-2">
            {conversations.slice(0, 5).map(conv => (
              <Tooltip key={conv.id}>
                <TooltipTrigger asChild>
                  <Button
                    variant={currentConversationId === conv.id ? 'secondary' : 'ghost'}
                    size="icon"
                    className="h-9 w-9"
                    onClick={() => onSelectConversation?.(conv.id)}
                  >
                    {conv.type === 'review' ? (
                      <FileText className="h-4 w-4" />
                    ) : (
                      <MessageSquare className="h-4 w-4" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p className="max-w-xs truncate">{conv.title}</p>
                </TooltipContent>
              </Tooltip>
            ))}
            {conversations.length > 5 && (
              <div className="text-xs text-muted-foreground">
                +{conversations.length - 5}
              </div>
            )}
          </div>
        )}

        {/* 其他页面的占位内容 */}
        {!showConversations && !collapsed && (
          <div className="flex-1 p-4">
            <div className="text-xs text-muted-foreground text-center">
              {currentView === 'graph' && '浏览知识图谱'}
              {currentView === 'projects' && '管理您的项目'}
              {currentView === 'favorites' && '查看收藏内容'}
              {currentView === 'demo' && '用户流程演示'}
            </div>
          </div>
        )}
      </div>

      {/* 折叠按钮 */}
      <div className="relative">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 -left-3 h-6 w-6 rounded-full border bg-white shadow-sm z-10 hover:bg-slate-100"
              onClick={onToggleCollapse}
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>{collapsed ? '展开侧边栏' : '折叠侧边栏'}</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}