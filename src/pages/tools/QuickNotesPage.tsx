import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Trash2, Search, Edit3, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

const QuickNotesPage: React.FC = () => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('quickNotes');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem('quickNotes', JSON.stringify(notes));
  }, [notes]);

  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '新建笔记',
      content: '',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    setNotes([newNote, ...notes]);
    setCurrentNote(newNote);
    setIsEditing(true);
  };

  const handleUpdateNote = (id: string, title: string, content: string) => {
    const updatedNotes = notes.map(note => 
      note.id === id 
        ? { ...note, title, content, updatedAt: Date.now() }
        : note
    );
    setNotes(updatedNotes);
    if (currentNote?.id === id) {
      setCurrentNote({ ...currentNote, title, content, updatedAt: Date.now() });
    }
  };

  const handleDeleteNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('确定要删除这条笔记吗？')) {
      setNotes(notes.filter(note => note.id !== id));
      if (currentNote?.id === id) {
        setCurrentNote(null);
        setIsEditing(false);
      }
    }
  };

  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={() => navigate('/utility-tools')}
          className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold">快速笔记</h1>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden">
        {/* Sidebar */}
        <div className="bg-white rounded-xl shadow-sm border border-zinc-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-zinc-200 space-y-4">
            <button
              onClick={handleCreateNote}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>新建笔记</span>
            </button>
            <div className="relative">
              <Search className="w-5 h-5 text-zinc-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜索笔记..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-zinc-100 border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {filteredNotes.length === 0 ? (
              <div className="p-8 text-center text-zinc-500">
                没有找到笔记
              </div>
            ) : (
              <ul className="divide-y divide-zinc-100">
                {filteredNotes.map(note => (
                  <li key={note.id}>
                    <button
                      onClick={() => {
                        setCurrentNote(note);
                        setIsEditing(false);
                      }}
                      className={`w-full text-left p-4 hover:bg-zinc-50 transition-colors relative group ${
                        currentNote?.id === note.id ? 'bg-blue-50 hover:bg-blue-50' : ''
                      }`}
                    >
                      <h3 className="font-medium text-zinc-900 truncate pr-8">
                        {note.title || '无标题'}
                      </h3>
                      <p className="text-sm text-zinc-500 truncate mt-1">
                        {note.content || '空内容'}
                      </p>
                      <p className="text-xs text-zinc-400 mt-2">
                        {formatDate(note.updatedAt)}
                      </p>
                      <div
                        onClick={(e) => handleDeleteNote(note.id, e)}
                        className="absolute right-4 top-4 p-1 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Editor Area */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-zinc-200 flex flex-col overflow-hidden relative">
          {currentNote ? (
            <>
              <div className="p-4 border-b border-zinc-200 flex justify-between items-center bg-zinc-50">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-zinc-500">
                    最后更新: {formatDate(currentNote.updatedAt)}
                  </span>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isEditing 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'hover:bg-zinc-200 text-zinc-700'
                  }`}
                >
                  {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                  <span>{isEditing ? '完成编辑' : '编辑'}</span>
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                {isEditing ? (
                  <div className="space-y-4 h-full flex flex-col">
                    <input
                      type="text"
                      value={currentNote.title}
                      onChange={(e) => handleUpdateNote(currentNote.id, e.target.value, currentNote.content)}
                      placeholder="笔记标题"
                      className="text-2xl font-bold w-full bg-transparent border-none focus:outline-none focus:ring-0 px-0"
                    />
                    <textarea
                      value={currentNote.content}
                      onChange={(e) => handleUpdateNote(currentNote.id, currentNote.title, e.target.value)}
                      placeholder="开始记录..."
                      className="flex-1 w-full bg-transparent border-none focus:outline-none focus:ring-0 px-0 resize-none"
                    />
                  </div>
                ) : (
                  <div className="prose max-w-none">
                    <h1 className="text-2xl font-bold mb-4">{currentNote.title || '无标题'}</h1>
                    <div className="whitespace-pre-wrap text-zinc-700">
                      {currentNote.content || <span className="text-zinc-400 italic">空内容</span>}
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-400">
              <Edit3 className="w-16 h-16 mb-4 opacity-20" />
              <p>选择一条笔记或新建笔记</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickNotesPage;
