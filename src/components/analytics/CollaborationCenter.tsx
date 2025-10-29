import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import logger from '@/utils/logger';
import { 
  Users,
  MessageSquare,
  Share2,
  Bell,
  Calendar,
  FileText,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Reply,
  Send,
  Plus,
  Settings,
  Clock,
  Tag,
  Filter,
  Search
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar?: string;
  status: 'online' | 'away' | 'offline';
}

interface Comment {
  id: string;
  user: User;
  content: string;
  timestamp: Date;
  replies?: Comment[];
  likes: number;
  dislikes: number;
}

interface SharedItem {
  id: string;
  type: 'report' | 'insight' | 'dashboard' | 'analysis';
  title: string;
  description: string;
  sharedBy: User;
  sharedWith: User[];
  comments: Comment[];
  timestamp: Date;
  permissions: 'view' | 'edit' | 'full';
  tags: string[];
  views: number;
}

const mockUsers: User[] = [
  {
    id: 'user1',
    name: 'Nguyễn Văn An',
    role: 'Chuyên viên phân tích',
    department: 'Sở Giáo dục',
    status: 'online'
  },
  {
    id: 'user2', 
    name: 'Trần Thị Bình',
    role: 'Trưởng phòng',
    department: 'Sở Y tế',
    status: 'online'
  },
  {
    id: 'user3',
    name: 'Lê Minh Cường',
    role: 'Chuyên viên',
    department: 'Sở Giao thông',
    status: 'away'
  }
];

const mockSharedItems: SharedItem[] = [
  {
    id: 'share1',
    type: 'insight',
    title: 'Phân tích xu hướng chất lượng không khí Q4',
    description: 'Báo cáo chi tiết về tình hình ô nhiễm không khí và các biện pháp cải thiện',
    sharedBy: mockUsers[0],
    sharedWith: [mockUsers[1], mockUsers[2]],
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    permissions: 'edit',
    tags: ['môi trường', 'không khí', 'q4-2024'],
    views: 23,
    comments: [
      {
        id: 'comment1',
        user: mockUsers[1],
        content: 'Dữ liệu rất chi tiết và hữu ích. Có thể bổ sung thêm so sánh với các quận khác không?',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        likes: 3,
        dislikes: 0
      },
      {
        id: 'comment2',
        user: mockUsers[2],
        content: 'Từ góc độ giao thông, tôi đề xuất thêm phân tích về mối tương quan giữa lưu lượng xe và AQI.',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        likes: 2,
        dislikes: 0
      }
    ]
  },
  {
    id: 'share2',
    type: 'dashboard',
    title: 'Dashboard giám sát giáo dục thời gian thực',
    description: 'Bảng điều khiển theo dõi các chỉ số giáo dục quan trọng của thành phố',
    sharedBy: mockUsers[1],
    sharedWith: [mockUsers[0]],
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    permissions: 'view',
    tags: ['giáo dục', 'dashboard', 'realtime'],
    views: 15,
    comments: [
      {
        id: 'comment3',
        user: mockUsers[0],
        content: 'Dashboard rất trực quan! Có thể thêm biểu đồ so sánh điểm số theo quận không?',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        likes: 4,
        dislikes: 0
      }
    ]
  },
  {
    id: 'share3',
    type: 'report',
    title: 'Báo cáo tổng kết hiệu suất giao thông tháng 11',
    description: 'Phân tích toàn diện về tình hình giao thông và đề xuất cải thiện',
    sharedBy: mockUsers[2],
    sharedWith: [mockUsers[0], mockUsers[1]],
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    permissions: 'full',
    tags: ['giao thông', 'tháng 11', 'báo cáo'],
    views: 31,
    comments: []
  }
];

export default function CollaborationCenter() {
  const [activeTab, setActiveTab] = useState('shared');
  const [selectedItem, setSelectedItem] = useState<SharedItem | null>(null);
  const [newComment, setNewComment] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState('all');

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'report': return <FileText className="w-4 h-4" />;
      case 'insight': return <Eye className="w-4 h-4" />;
      case 'dashboard': return <Calendar className="w-4 h-4" />;
      case 'analysis': return <Settings className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'report': return 'Báo cáo';
      case 'insight': return 'Thông tin chi tiết';
      case 'dashboard': return 'Dashboard';
      case 'analysis': return 'Phân tích';
      default: return type;
    }
  };

  const getPermissionBadge = (permission: string) => {
    switch (permission) {
      case 'view': return <Badge variant="outline">Chỉ xem</Badge>;
      case 'edit': return <Badge variant="secondary">Chỉnh sửa</Badge>;
      case 'full': return <Badge>Toàn quyền</Badge>;
      default: return <Badge variant="outline">{permission}</Badge>;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-success';
      case 'away': return 'bg-warning';
      case 'offline': return 'bg-muted';
      default: return 'bg-muted';
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim() || !selectedItem) return;
    
    // Simulate adding comment
    logger.userAction('Add comment', { comment: newComment, item: selectedItem?.id });
    setNewComment('');
  };

  const filteredItems = mockSharedItems.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTag = filterTag === 'all' || item.tags.includes(filterTag);
    
    return matchesSearch && matchesTag;
  });

  const allTags = Array.from(new Set(mockSharedItems.flatMap(item => item.tags)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-3">
            <Users className="w-6 h-6 text-primary" />
            Trung tâm cộng tác
          </h2>
          <p className="text-muted-foreground">
            Chia sẻ và cộng tác trên các báo cáo, phân tích và dashboard
          </p>
        </div>
        
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Chia sẻ mới
        </Button>
      </div>

      {/* Active Users */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Người dùng đang hoạt động
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            {mockUsers.map((user) => (
              <div key={user.id} className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${getStatusColor(user.status)}`} />
                </div>
                <div>
                  <p className="font-medium text-sm">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.role}</p>
                  <p className="text-xs text-muted-foreground">{user.department}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm nội dung chia sẻ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        
        <select 
          value={filterTag} 
          onChange={(e) => setFilterTag(e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm bg-background"
        >
          <option value="all">Tất cả tags</option>
          {allTags.map(tag => (
            <option key={tag} value={tag}>{tag}</option>
          ))}
        </select>

        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Bộ lọc
        </Button>
      </div>

      {/* Shared Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Items List */}
        <div className="space-y-4">
          <h3 className="font-semibold">Nội dung được chia sẻ</h3>
          
          {filteredItems.map((item) => (
            <Card 
              key={item.id} 
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedItem?.id === item.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedItem(item)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {getTypeIcon(item.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{item.title}</h4>
                      {getPermissionBadge(item.permissions)}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.timestamp.toLocaleString('vi-VN')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {item.views} lượt xem
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />
                        {item.comments.length} bình luận
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs">
                            {item.sharedBy.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{item.sharedBy.name}</span>
                      </div>
                      
                      <div className="flex gap-1">
                        {item.tags.slice(0, 2).map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {item.tags.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{item.tags.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="space-y-4">
          {selectedItem ? (
            <>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      {getTypeIcon(selectedItem.type)}
                      {selectedItem.title}
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="gap-2">
                        <Share2 className="w-3 h-3" />
                        Chia sẻ
                      </Button>
                      <Button size="sm" className="gap-2">
                        <Eye className="w-3 h-3" />
                        Xem
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{selectedItem.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Loại</p>
                      <p className="font-medium">{getTypeLabel(selectedItem.type)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Quyền</p>
                      <div>{getPermissionBadge(selectedItem.permissions)}</div>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Chia sẻ bởi</p>
                      <p className="font-medium">{selectedItem.sharedBy.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Lượt xem</p>
                      <p className="font-medium">{selectedItem.views}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Tags</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedItem.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Được chia sẻ với</p>
                    <div className="flex gap-2">
                      {selectedItem.sharedWith.map(user => (
                        <div key={user.id} className="flex items-center gap-2 text-sm">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="text-xs">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span>{user.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Comments */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Bình luận ({selectedItem.comments.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Add Comment */}
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Thêm bình luận..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={3}
                    />
                    <div className="flex justify-end">
                      <Button size="sm" onClick={handleAddComment} className="gap-2">
                        <Send className="w-3 h-3" />
                        Gửi bình luận
                      </Button>
                    </div>
                  </div>

                  {/* Comments List */}
                  <div className="space-y-4">
                    {selectedItem.comments.map((comment) => (
                      <div key={comment.id} className="p-3 border rounded-lg">
                        <div className="flex items-start gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="text-xs">
                              {comment.user.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{comment.user.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {comment.timestamp.toLocaleString('vi-VN')}
                              </span>
                            </div>
                            
                            <p className="text-sm mb-3">{comment.content}</p>
                            
                            <div className="flex items-center gap-4">
                              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                                <ThumbsUp className="w-3 h-3" />
                                {comment.likes}
                              </button>
                              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                                <ThumbsDown className="w-3 h-3" />
                                {comment.dislikes}
                              </button>
                              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                                <Reply className="w-3 h-3" />
                                Trả lời
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-medium mb-2">Chọn nội dung để xem chi tiết</h3>
                <p className="text-sm text-muted-foreground">
                  Chọn một mục từ danh sách để xem thông tin chi tiết và bình luận
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}