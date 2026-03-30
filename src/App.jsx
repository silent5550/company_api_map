import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { 
  Search, Box, Users, Link2, AlertCircle, ChevronRight, Database, 
  Globe, LayoutGrid, X, FileText, ArrowUpRight, BarChart3,
  Network, Link as LinkIcon, Filter, Download, Code2, Activity, 
  ArrowLeft, Clock, Server, CheckCircle2, XCircle, Plus, Upload, 
  FileSpreadsheet, KeyRound, Eye, EyeOff, PlusCircle, Layers, 
  Info, PieChart, ChevronLeft, AppWindow, Edit, Trash2, HelpCircle
} from 'lucide-react';

// ==========================================
// 1. 数据模拟 (Mock Data) 包含真实附件数据
// ==========================================
const INITIAL_PROVIDERS = [
  { id: 'p_algo', name: '算法', owner: '姜杰、董阮琛', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
  { id: 'p_customer', name: '客户', owner: '汪翔', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { id: 'p_security', name: '安全', owner: '肖浩', color: 'bg-rose-100 text-rose-700 border-rose-200' },
  { id: 'p_qts', name: 'QTS', owner: '孙业', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { id: 'p_order', name: '订单', owner: '包明天', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { id: 'p_merchant', name: '商家', owner: '肖海杰', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { id: 'p_item', name: '商品', owner: '张涛', color: 'bg-cyan-100 text-cyan-700 border-cyan-200' },
];

const INITIAL_APIS = [
  { id: 'api1', providerId: 'p_algo', name: '类目预测（含物料组）', publicDomain: 'ailab-category-service-pro.zkh360.com', url: '/category/predict', method: 'POST', version: 'V1', owner: '姜杰、董阮琛', status: '已上线', desc: '类目预测（含物料组）', docUrl: '' },
  { id: 'api2', providerId: 'p_customer', name: '按编码获取地址信息', publicDomain: 'api-platform.zkh360.com', url: '/v2/area/{code}', method: 'GET', version: 'V1', owner: '汪翔', status: '已上线', desc: '按编码获取地址信息', docUrl: '' },
  { id: 'api3', providerId: 'p_algo', name: '类目预测', publicDomain: 'ailab-category-service-pro.zkh360.com', url: '/qts/predict', method: 'POST', version: 'V1', owner: '姜杰、董阮琛', status: '已上线', desc: '类目预测', docUrl: '' },
  { id: 'api4', providerId: 'p_security', name: '登录', publicDomain: 'auth.zkh360.com', url: '/server/oauth/token', method: 'POST', version: 'V1', owner: '肖浩', status: '已上线', desc: '登录', docUrl: '' },
  { id: 'api5', providerId: 'p_qts', name: '算法异步智能识别结果通知', publicDomain: 'MQ_INST_1602027139684780_BXigYrks', url: 'intelligence_result_qts_topic', method: 'MQ', version: 'V1', owner: '孙业', status: '已上线', desc: '算法异步智能识别结果通知询报价后端服务', docUrl: '' },
  { id: 'api6', providerId: 'p_order', name: '查询送货清单V2', publicDomain: 'zkh-oms.zkh360.com', url: '/vendor/delivery/query/v2', method: 'POST', version: 'V1', owner: '包明天', status: '已上线', desc: '查询送货清单V2', docUrl: '' },
  { id: 'api7', providerId: 'p_merchant', name: '添加站内信', publicDomain: 'vc-system.zkh360.com', url: '/api/v2/saveMessageByClassify', method: 'POST', version: 'V1', owner: '肖海杰', status: '已上线', desc: '添加站内信', docUrl: '' },
  { id: 'api8', providerId: 'p_customer', name: '根据客户ID查客户信息', publicDomain: 'zkh-customer-center.zkh360.com', url: '/customers/{customerId}', method: 'GET', version: 'V1', owner: '汪翔', status: '已上线', desc: '根据客户ID查客户信息', docUrl: '' },
  { id: 'api9', providerId: 'p_item', name: '商品中心接口-SKU', publicDomain: 'cc-gateway.zkh360.com', url: '/api/cc/v1/sku/detail', method: 'GET', version: 'V1', owner: '张涛', status: '已上线', desc: '商品中心接口-SKU：商品单个查询接口', docUrl: '' },
  { id: 'api10', providerId: 'p_item', name: '商品中心接口-销售价格', publicDomain: 'cc-gateway.zkh360.com', url: '/api/sp/v1/companysaleprice/page', method: 'POST', version: 'V1', owner: '张涛', status: '已上线', desc: '商品中心接口-销售价格：销售价格清单查询接口-查询分公司价格', docUrl: '' },
];

const INITIAL_CONSUMERS = [
  { id: 'c1', domain: 'QTS', scenario: '智能匹配中台服务', serviceName: 'zkh-qts-apr-search-pro', owner: '孙业', appKey: 'ak_8f9a2b3c', appSecret: 'sk_1e2f3a4b5c6d', createTime: '2023-01-12' },
  { id: 'c2', domain: '商家', scenario: 'VC档案', serviceName: 'zkh-pms-pms-supplier-pro-pro', owner: '肖海杰', appKey: 'ak_2b3c4d5e', appSecret: 'sk_5e6f7a8b9c0d', createTime: '2023-03-05' },
  { id: 'c3', domain: '商家', scenario: 'VC基础服务', serviceName: 'zkh-vc-vc-system-pro-pro', owner: '肖海杰', appKey: 'ak_5c6d7e8f', appSecret: 'sk_9c0d1e2f3a4b', createTime: '2023-03-08' },
  { id: 'c4', domain: 'QTS', scenario: '竞价后台', serviceName: 'zkh-qts-bid-service-pro', owner: '孙业', appKey: 'ak_1a2b3c4d', appSecret: 'sk_d5e6f7a8b9c0', createTime: '2023-04-11' },
  { id: 'c5', domain: '大数据', scenario: '订单全流程', serviceName: 'zkh-bi-order-tracking-pro', owner: '李托托', appKey: 'ak_9f8e7d6c', appSecret: 'sk_4b3a2f1e0d9c', createTime: '2023-06-22' },
];

const INITIAL_RELATIONS = [
  { apiId: 'api1', consumerId: 'c1' },
  { apiId: 'api2', consumerId: 'c2' },
  { apiId: 'api3', consumerId: 'c1' },
  { apiId: 'api4', consumerId: 'c1' },
  { apiId: 'api5', consumerId: 'c1' },
  { apiId: 'api6', consumerId: 'c3' },
  { apiId: 'api7', consumerId: 'c4' },
  { apiId: 'api8', consumerId: 'c4' },
  { apiId: 'api9', consumerId: 'c5' },
  { apiId: 'api10', consumerId: 'c5' },
];

// ==========================================
// 2. 全局状态上下文 (Context)
// ==========================================
const AppContext = createContext({});

// ==========================================
// 3. 基础与复用组件
// ==========================================
const OwnerBadge = ({ name }) => {
  const colors = [
    'bg-blue-50 text-blue-700 border-blue-200', 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'bg-indigo-50 text-indigo-700 border-indigo-200', 'bg-orange-50 text-orange-700 border-orange-200',
    'bg-rose-50 text-rose-700 border-rose-200', 'bg-cyan-50 text-cyan-700 border-cyan-200',
    'bg-purple-50 text-purple-700 border-purple-200'
  ];
  let hash = 0;
  if(name) {
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colorClass = colors[Math.abs(hash) % colors.length];
  return (
    <div className={`inline-flex items-center px-2 py-1 rounded border ${colorClass} text-xs font-medium whitespace-nowrap`}>
      <div className="w-4 h-4 rounded-full bg-white/60 flex items-center justify-center mr-1.5 shadow-sm text-[10px] font-bold">{name ? name.charAt(0) : '?'}</div>
      {name || '未知'}
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const styles = {
    '已上线': 'bg-emerald-50 text-emerald-600 border-emerald-200',
    '开发中': 'bg-blue-50 text-blue-600 border-blue-200',
    '已废弃': 'bg-slate-100 text-slate-500 border-slate-200',
    '规划中': 'bg-orange-50 text-orange-600 border-orange-200'
  };
  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || 'bg-slate-100'}`}>{status}</span>;
};

const TokenCell = ({ consumer }) => {
  const { currentUser } = useContext(AppContext);
  const [show, setShow] = useState(false);
  const isOwner = consumer.owner === currentUser || currentUser.includes('架构师');

  if (!isOwner) {
    return (
      <div className="text-xs font-mono text-slate-400 bg-slate-50 border border-slate-100 p-1.5 rounded inline-block w-48 truncate" title="仅申请人可见">
        <KeyRound size={12} className="inline mr-1" /> ***************
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="text-[11px] font-mono text-slate-600 bg-slate-100 border border-slate-200 p-1.5 rounded shadow-inner min-w-[160px]">
        {show ? (
          <div><div className="text-indigo-600"><span className="text-slate-400">AK:</span> {consumer.appKey}</div><div className="text-emerald-600 mt-0.5"><span className="text-slate-400">SK:</span> {consumer.appSecret}</div></div>
        ) : (
          <div><div><span className="text-slate-400">AK:</span> ********</div><div className="mt-0.5"><span className="text-slate-400">SK:</span> ********</div></div>
        )}
      </div>
      <button onClick={() => setShow(!show)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title={show ? "隐藏" : "显示明文"}>
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
};

const Pagination = ({ total, current, pageSize, onChange }) => {
  const pages = Math.ceil(total / pageSize) || 1;
  if (total === 0) return null;
  return (
    <div className="flex items-center justify-between px-5 py-3 border-t border-slate-200 bg-white sticky bottom-0 z-10">
      <div className="text-sm text-slate-500">共 <span className="font-semibold text-slate-700 mx-1">{total}</span> 条记录</div>
      <div className="flex items-center space-x-2">
        <button disabled={current <= 1} onClick={() => onChange(current - 1)} className="p-1.5 rounded bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"><ChevronLeft size={16} /></button>
        <span className="text-sm text-slate-600 px-3 font-medium">{current} <span className="text-slate-400 font-normal mx-1">/</span> {pages}</span>
        <button disabled={current >= pages} onClick={() => onChange(current + 1)} className="p-1.5 rounded bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"><ChevronRight size={16} /></button>
      </div>
    </div>
  );
};

const Drawer = ({ isOpen, onClose, title, subtitle, icon, children }) => {
  if (!isOpen) return null;
  return (
    <>
      <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 w-[800px] bg-white shadow-2xl z-50 transform transition-transform flex flex-col border-l border-slate-200">
        <div className="flex items-start justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">{icon}</div>
            <div>
              <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
              {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30 relative">
          {children}
        </div>
      </div>
    </>
  );
};

// ==========================================
// 4. 解析器工具
// ==========================================
const parseCSV = (text) => {
  let ret = [], currentRow = [], inQuote = false, value = '';
  for (let i = 0; i < text.length; i++) {
    let ch = text[i]; let nextCh = text[i+1];
    if (inQuote) {
      if (ch === '"') {
        if (nextCh === '"') { value += '"'; i++; } else { inQuote = false; }
      } else { value += ch; }
    } else {
      if (ch === '"') { inQuote = true; } 
      else if (ch === ',') { currentRow.push(value); value = ''; } 
      else if (ch === '\n' || ch === '\r') {
        currentRow.push(value); ret.push(currentRow); currentRow = []; value = '';
        if (ch === '\r' && nextCh === '\n') i++; 
      } else { value += ch; }
    }
  }
  if (value !== '' || currentRow.length > 0) { currentRow.push(value); ret.push(currentRow); }
  return ret;
}

// ==========================================
// 5. 核心业务视图与全局弹窗
// ==========================================

const GlobalToast = () => {
  const { toast } = useContext(AppContext);
  if (!toast.show) return null;
  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
      <div className={`flex items-center px-4 py-3 rounded-lg shadow-lg border ${
        toast.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
      }`}>
        {toast.type === 'success' ? <CheckCircle2 size={18} className="mr-2 text-emerald-500" /> : <XCircle size={18} className="mr-2 text-rose-500" />}
        <span className="text-sm font-medium">{toast.message}</span>
      </div>
    </div>
  );
};

const ConfirmModal = () => {
  const { confirmDialog, setConfirmDialog } = useContext(AppContext);
  if (!confirmDialog.isOpen) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[90] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-[400px] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
         <div className="p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center mr-4 flex-shrink-0">
                <AlertCircle size={20} className="text-rose-600" />
              </div>
              <h2 className="text-lg font-bold text-slate-800">{confirmDialog.title}</h2>
            </div>
            <p className="text-sm text-slate-600 ml-14">{confirmDialog.message}</p>
         </div>
         <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end space-x-3">
            <button onClick={() => setConfirmDialog({ isOpen: false })} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">取消</button>
            <button onClick={() => { confirmDialog.onConfirm(); setConfirmDialog({ isOpen: false }); }} className="px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-medium hover:bg-rose-700 transition-colors">确认删除</button>
         </div>
      </div>
    </div>
  );
};

const UploadResultModal = () => {
  const { uploadResult, setUploadResult } = useContext(AppContext);
  if (!uploadResult) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-[400px] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
         <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-emerald-50">
            <h2 className="text-lg font-bold text-emerald-800 flex items-center">
              <CheckCircle2 size={20} className="mr-2 text-emerald-600" /> 批量导入成功
            </h2>
         </div>
         <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">系统已根据您的文件内容完成了接口能力与应用场景的注册关联，并自动去重处理。</p>
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-4 space-y-3 text-sm">
               <div className="flex justify-between items-center">
                 <span className="text-slate-500 flex items-center"><Database size={14} className="mr-2"/> 新增能力域</span>
                 <span className="font-bold text-slate-800">{uploadResult.addedProviders} 个</span>
               </div>
               <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                 <span className="text-slate-500 flex items-center"><Box size={14} className="mr-2"/> 成功注册接口</span>
                 <span className="font-bold text-blue-600">{uploadResult.addedApis} 个</span>
               </div>
               <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                 <span className="text-slate-500 flex items-center"><LayoutGrid size={14} className="mr-2"/> 接入应用场景</span>
                 <span className="font-bold text-emerald-600">{uploadResult.addedConsumers} 个</span>
               </div>
            </div>
            <div className="bg-blue-50 text-blue-700 text-xs p-3 rounded flex items-start">
               <Info size={14} className="mr-2 flex-shrink-0 mt-0.5" />
               系统已自动生成 AppKey 与 AppSecret。
            </div>
         </div>
         <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
            <button onClick={() => setUploadResult(null)} className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">我知道了</button>
         </div>
      </div>
    </div>
  );
};

const ConsumerFormModal = () => {
  const { isConsumerModalOpen, setIsConsumerModalOpen, editingConsumer, consumers, setConsumers, showToast, currentUser } = useContext(AppContext);
  if (!isConsumerModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const domain = e.target.domain.value;
    const serviceName = e.target.serviceName.value;
    const scenario = e.target.scenario.value;
    const owner = e.target.owner.value;

    if (editingConsumer) {
      setConsumers(consumers.map(c => c.id === editingConsumer.id ? { ...c, domain, serviceName, scenario, owner } : c));
      showToast('应用场景档案更新成功！');
    } else {
      setConsumers([{
        id: `c_${Date.now()}`, domain, serviceName, scenario, owner,
        appKey: `ak_${Math.random().toString(36).substr(2, 8)}`,
        appSecret: `sk_${Math.random().toString(36).substr(2, 16)}`,
        createTime: new Date().toISOString().split('T')[0]
      }, ...consumers]);
      showToast('新的应用场景档案创建成功！');
    }
    setIsConsumerModalOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-[500px] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-emerald-50 text-emerald-800 flex-shrink-0">
          <h2 className="text-lg font-bold flex items-center"><AppWindow size={18} className="mr-2 text-emerald-600" /> {editingConsumer ? '编辑应用场景档案' : '新增应用场景档案'}</h2>
          <button onClick={() => setIsConsumerModalOpen(false)} className="text-emerald-600 hover:text-emerald-800"><X size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-semibold text-slate-600 mb-1">应用归属域 <span className="text-rose-500">*</span></label><input name="domain" defaultValue={editingConsumer?.domain} required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none" placeholder="例如：电商、物流..." /></div>
            <div><label className="block text-xs font-semibold text-slate-600 mb-1">场景负责人 <span className="text-rose-500">*</span></label><input name="owner" defaultValue={editingConsumer?.owner || currentUser} required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none" placeholder="研发Owner姓名" /></div>
            <div className="col-span-2"><label className="block text-xs font-semibold text-slate-600 mb-1">应用服务名 (Service Name) <span className="text-rose-500">*</span></label><input name="serviceName" defaultValue={editingConsumer?.serviceName} required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none" placeholder="例如：zkh-qts-apr-search-pro" /></div>
            <div className="col-span-2"><label className="block text-xs font-semibold text-slate-600 mb-1">应用场景描述 <span className="text-rose-500">*</span></label><input name="scenario" defaultValue={editingConsumer?.scenario} required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none" placeholder="例如：智能匹配中台服务" /></div>
          </div>
          <div className="pt-4 flex justify-end space-x-3 border-t border-slate-100">
            <button type="button" onClick={() => setIsConsumerModalOpen(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">取消</button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors">保存档案</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const StatsView = () => {
  const { providers, apis, consumers, relations } = useContext(AppContext);
  const totalProviders = providers.length;
  const totalApis = apis.length;
  const totalConsumers = consumers.length;
  const w = 240, h = 60;

  return (
    <div className="h-full flex flex-col p-6 animate-in fade-in duration-300 bg-slate-50/50 overflow-auto">
      <div className="mb-6"><h1 className="text-xl font-bold text-slate-800">系统统计概览</h1><p className="text-sm text-slate-500 mt-1">全域系统能力资产分布与健康度分析</p></div>
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center shadow-sm"><div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center mr-5"><Database size={24} className="text-indigo-600"/></div><div><div className="text-sm font-medium text-slate-500 mb-1">能力域总数</div><div className="text-3xl font-bold text-slate-800">{totalProviders}</div></div></div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center shadow-sm"><div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mr-5"><Box size={24} className="text-blue-600"/></div><div><div className="text-sm font-medium text-slate-500 mb-1">沉淀接口总数</div><div className="text-3xl font-bold text-slate-800">{totalApis}</div></div></div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center shadow-sm"><div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mr-5"><LayoutGrid size={24} className="text-emerald-600"/></div><div><div className="text-sm font-medium text-slate-500 mb-1">接入应用场景</div><div className="text-3xl font-bold text-slate-800">{totalConsumers}</div></div></div>
      </div>

      <h2 className="text-lg font-bold text-slate-800 mb-4">各能力域核心指标</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6">
        {providers.map((provider, idx) => {
          const domainApis = apis.filter(a => a.providerId === provider.id);
          const apiCount = domainApis.length;
          const apiIds = domainApis.map(a => a.id);
          const domainRelations = relations.filter(r => apiIds.includes(r.apiId));
          const uniqueConsumers = new Set(domainRelations.map(r => r.consumerId)).size;
          const seed = provider.id.charCodeAt(provider.id.length - 1);
          const callCount = domainRelations.length * 15200 + seed * 2305 + 8500;

          const trendData = Array.from({length: 14}).map((_, i) => 200 + Math.sin((i + seed) * 0.5) * 100 + (idx * 20));
          const maxVal = Math.max(...trendData) * 1.1;
          const points = trendData.map((d, i) => `${(i / (trendData.length - 1)) * w},${h - (d / maxVal) * h}`).join(' ');
          const areaPoints = `0,${h} ${points} ${w},${h}`;
          const strokeColor = '#3b82f6'; 

          return (
            <div key={provider.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center"><div className="font-bold text-slate-800 text-base">{provider.name}</div><OwnerBadge name={provider.owner} /></div>
              <div className="p-5 flex-1">
                <div className="grid grid-cols-3 gap-4 text-center mb-6">
                  <div><div className="text-xl font-bold text-slate-800">{apiCount}</div><div className="text-xs text-slate-500 mt-1">接口数量</div></div>
                  <div><div className="text-xl font-bold text-slate-800">{uniqueConsumers}</div><div className="text-xs text-slate-500 mt-1">接入场景</div></div>
                  <div><div className="text-xl font-bold text-slate-800">{callCount.toLocaleString()}</div><div className="text-xs text-slate-500 mt-1">累计调用</div></div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="text-xs text-slate-400 mb-2 flex justify-between"><span>近14天调用趋势</span><span>{Math.floor(trendData[trendData.length-1])} 次/天</span></div>
                  <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-12 overflow-visible">
                    <defs><linearGradient id={`grad-${provider.id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={strokeColor} stopOpacity="0.2" /><stop offset="100%" stopColor={strokeColor} stopOpacity="0" /></linearGradient></defs>
                    <polygon points={areaPoints} fill={`url(#grad-${provider.id})`} />
                    <polyline points={points} fill="none" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ApiTableView = () => {
  const { apis, providers, globalSearch, setIsRegisterModalOpen, openApplyModal, openDocModal, openDrawer } = useContext(AppContext);
  const [filterDomain, setFilterDomain] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterFuzzy, setFilterFuzzy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  
  useEffect(() => { setCurrentPage(1); }, [globalSearch, filterDomain, filterStatus, filterFuzzy]);

  let filteredData = apis;
  if (globalSearch) filteredData = filteredData.filter(item => item.name.includes(globalSearch) || item.desc.includes(globalSearch));
  if (filterDomain) filteredData = filteredData.filter(item => item.providerId === filterDomain);
  if (filterStatus) filteredData = filteredData.filter(item => item.status === filterStatus);
  if (filterFuzzy) {
    const lowerFuzzy = filterFuzzy.toLowerCase();
    filteredData = filteredData.filter(item => 
      (item.name && item.name.toLowerCase().includes(lowerFuzzy)) ||
      (item.desc && item.desc.toLowerCase().includes(lowerFuzzy)) ||
      (item.publicDomain && item.publicDomain.toLowerCase().includes(lowerFuzzy)) ||
      (item.url && item.url.toLowerCase().includes(lowerFuzzy))
    );
  }

  const totalItems = filteredData.length;
  const safePage = Math.min(Math.max(currentPage, 1), Math.ceil(totalItems / pageSize) || 1);
  const paginatedData = filteredData.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="h-full flex flex-col p-6 animate-in fade-in duration-300 bg-slate-50/50">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <div><h1 className="text-xl font-bold text-slate-800">能力接口清单</h1><p className="text-sm text-slate-500 mt-1">全局视角的业务域接口台账 (共 {totalItems} 个)</p></div>
          <div className="flex space-x-3">
            <button onClick={() => setIsRegisterModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 flex items-center transition-colors"><Plus size={16} className="mr-2"/> 接口注册</button>
            <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-slate-50 flex items-center transition-colors"><Download size={16} className="mr-2"/> 导出台账</button>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="支持按能力点、描述、公网域名、地址进行模糊搜索" className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-md text-sm transition-all outline-none" value={filterFuzzy} onChange={(e) => setFilterFuzzy(e.target.value)} />
          </div>
          <div className="w-px h-6 bg-slate-200 mx-2"></div>
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5">
            <Database size={14} className="text-slate-400 mr-2"/>
            <select className="bg-transparent text-sm outline-none text-slate-700 w-32 cursor-pointer" value={filterDomain} onChange={(e) => setFilterDomain(e.target.value)}><option value="">全部能力域</option>{providers.map(p => <option key={p.id} value={p.id}>{p.name.split(' ')[0]}</option>)}</select>
          </div>
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5">
            <Activity size={14} className="text-slate-400 mr-2"/>
            <select className="bg-transparent text-sm outline-none text-slate-700 w-32 cursor-pointer" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="">全部状态</option><option value="已上线">已上线</option><option value="开发中">开发中</option><option value="规划中">规划中</option><option value="已废弃">已废弃</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col relative">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left text-sm whitespace-nowrap min-w-max">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="px-5 py-3.5 font-semibold text-slate-700">能力域</th><th className="px-5 py-3.5 font-semibold text-slate-700">能力点</th><th className="px-5 py-3.5 font-semibold text-slate-700">接口描述</th><th className="px-5 py-3.5 font-semibold text-slate-700">公网域名</th><th className="px-5 py-3.5 font-semibold text-slate-700">接口地址</th><th className="px-5 py-3.5 font-semibold text-slate-700">版本</th><th className="px-5 py-3.5 font-semibold text-slate-700">状态</th><th className="px-5 py-3.5 font-semibold text-slate-700">负责人</th>
                <th className="px-5 py-3.5 font-semibold text-slate-700 text-center sticky right-0 bg-slate-50 border-l border-slate-200 z-20">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedData.map(api => {
                const provider = providers.find(p => p.id === api.providerId);
                return (
                  <tr key={api.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-5 py-4"><span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${provider?.color || 'bg-slate-100 text-slate-700'}`}>{provider?.name.split(' ')[0]}</span></td>
                    <td className="px-5 py-4 font-medium text-slate-900">{api.name}</td><td className="px-5 py-4 text-slate-500 max-w-[150px] truncate" title={api.desc}>{api.desc}</td><td className="px-5 py-4 font-mono text-slate-600 text-xs truncate max-w-[150px]" title={api.publicDomain}>{api.publicDomain}</td><td className="px-5 py-4 font-mono text-slate-600 text-xs">{api.url}</td><td className="px-5 py-4 font-mono text-slate-600 text-xs">{api.version}</td><td className="px-5 py-4"><StatusBadge status={api.status} /></td><td className="px-5 py-4"><OwnerBadge name={api.owner} /></td>
                    <td className="px-5 py-4 text-center sticky right-0 bg-white group-hover:bg-slate-50/80 border-l border-slate-100 transition-colors z-10">
                      <div className="flex justify-center items-center space-x-3">
                         <button onClick={() => openApplyModal(api.id)} className="text-emerald-600 font-medium hover:text-emerald-800 hover:underline inline-flex items-center text-sm whitespace-nowrap"><PlusCircle size={14} className="mr-1" /> 申请接入</button>
                        <div className="w-px h-3 bg-slate-300"></div>
                        <button onClick={() => openDocModal(api.id)} className="text-indigo-600 font-medium hover:text-indigo-800 hover:underline inline-flex items-center text-sm whitespace-nowrap"><FileText size={14} className="mr-1" /> 文档</button>
                        <div className="w-px h-3 bg-slate-300"></div>
                        <button onClick={() => openDrawer('api-scenario', api.id)} className="text-blue-600 font-medium hover:text-blue-800 hover:underline inline-flex items-center text-sm whitespace-nowrap">应用场景</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paginatedData.length === 0 && <tr><td colSpan="9" className="py-24 text-center text-slate-500"><Box size={48} className="mx-auto mb-4 text-slate-300" /><p>未找到匹配的接口数据</p></td></tr>}
            </tbody>
          </table>
        </div>
        <Pagination total={totalItems} current={safePage} pageSize={pageSize} onChange={setCurrentPage} />
      </div>
    </div>
  );
};

const AppTableView = () => {
  const { consumers, relations, globalSearch, openAppDepsModal, openDrawer } = useContext(AppContext);
  const [filterAppDomain, setFilterAppDomain] = useState('');
  const [filterAppFuzzy, setFilterAppFuzzy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  useEffect(() => { setCurrentPage(1); }, [globalSearch, filterAppDomain, filterAppFuzzy]);

  const uniqueAppDomains = Array.from(new Set(consumers.map(c => c.domain)));
  let filteredApps = consumers;
  
  if (globalSearch) {
    filteredApps = filteredApps.filter(app => app.scenario.includes(globalSearch) || app.domain.includes(globalSearch) || app.serviceName.includes(globalSearch));
  }
  if (filterAppDomain) filteredApps = filteredApps.filter(app => app.domain === filterAppDomain);
  if (filterAppFuzzy) {
    const lower = filterAppFuzzy.toLowerCase();
    filteredApps = filteredApps.filter(app => app.scenario.toLowerCase().includes(lower) || app.serviceName.toLowerCase().includes(lower) || app.owner.toLowerCase().includes(lower));
  }

  const totalItems = filteredApps.length;
  const safePage = Math.min(Math.max(currentPage, 1), Math.ceil(totalItems / pageSize) || 1);
  const paginatedApps = filteredApps.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="h-full flex flex-col p-6 animate-in fade-in duration-300 bg-slate-50/50">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-slate-800 mb-4">业务场景调用依赖</h1>
        <div className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="支持按业务场景、应用服务名、负责人进行模糊搜索" className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-md text-sm transition-all outline-none" value={filterAppFuzzy} onChange={(e) => setFilterAppFuzzy(e.target.value)} />
          </div>
          <div className="w-px h-6 bg-slate-200 mx-2"></div>
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5">
            <Globe size={14} className="text-slate-400 mr-2"/>
            <select className="bg-transparent text-sm outline-none text-slate-700 w-40 cursor-pointer" value={filterAppDomain} onChange={(e) => setFilterAppDomain(e.target.value)}>
              <option value="">全部应用域</option>
              {uniqueAppDomains.map(domain => <option key={domain} value={domain}>{domain}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col relative">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left text-sm whitespace-nowrap min-w-max">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="px-5 py-3.5 font-semibold text-slate-700 w-40">应用域</th><th className="px-5 py-3.5 font-semibold text-slate-700">业务场景</th><th className="px-5 py-3.5 font-semibold text-slate-700">应用方服务名</th><th className="px-5 py-3.5 font-semibold text-slate-700">负责人</th><th className="px-5 py-3.5 font-semibold text-slate-700">Token 凭证 (AppKey/Secret)</th><th className="px-5 py-3.5 font-semibold text-slate-700 text-center">能力依赖</th>
                <th className="px-5 py-3.5 font-semibold text-slate-700 text-center sticky right-0 bg-slate-50 border-l border-slate-200 z-20">调用详情</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedApps.map(app => {
                const depCount = relations.filter(r => r.consumerId === app.id).length;
                return (
                  <tr key={app.id} className="hover:bg-emerald-50/50 transition-colors group">
                    <td className="px-5 py-4"><span className="inline-flex items-center text-slate-700 font-medium"><Globe size={14} className="mr-2 text-slate-400" />{app.domain}</span></td>
                    <td className="px-5 py-4 font-medium text-slate-900">{app.scenario}</td>
                    <td className="px-5 py-4 font-mono text-slate-600 text-xs bg-slate-50 rounded px-2 border border-slate-100">{app.serviceName}</td>
                    <td className="px-5 py-4"><OwnerBadge name={app.owner} /></td>
                    <td className="px-5 py-4"><TokenCell consumer={app} /></td>
                    <td className="px-5 py-4 text-center"><button onClick={() => openAppDepsModal(app.id)} className="bg-emerald-100 text-emerald-700 py-1 px-3 rounded-full text-xs font-bold hover:bg-emerald-200 transition-colors" title="点击查看依赖详情">{depCount}</button></td>
                    <td className="px-5 py-4 text-center sticky right-0 bg-white group-hover:bg-emerald-50/50 border-l border-slate-100 transition-colors z-10"><button onClick={() => openDrawer('app-call-details', app.id)} className="text-blue-600 font-medium hover:text-blue-800 hover:underline inline-flex items-center justify-center text-sm whitespace-nowrap">调用详情 <ChevronRight size={14} className="ml-0.5 opacity-0 group-hover:opacity-100 transition-opacity" /></button></td>
                  </tr>
                );
              })}
              {paginatedApps.length === 0 && <tr><td colSpan="7" className="py-24 text-center text-slate-500"><LayoutGrid size={48} className="mx-auto mb-4 text-slate-300" /><p>未找到匹配的业务场景数据</p></td></tr>}
            </tbody>
          </table>
        </div>
        <Pagination total={totalItems} current={safePage} pageSize={pageSize} onChange={setCurrentPage} />
      </div>
    </div>
  );
};

const AppManageView = () => {
  const { consumers, setConsumers, relations, setRelations, globalSearch, openConsumerModal, showToast, setConfirmDialog } = useContext(AppContext);
  const [manageFilterFuzzy, setManageFilterFuzzy] = useState('');
  const [manageCurrentPage, setManageCurrentPage] = useState(1);

  useEffect(() => { setManageCurrentPage(1); }, [globalSearch, manageFilterFuzzy]);

  let filteredApps = consumers;
  if (globalSearch) filteredApps = filteredApps.filter(app => app.scenario.includes(globalSearch) || app.domain.includes(globalSearch) || app.serviceName.includes(globalSearch));
  if (manageFilterFuzzy) {
    const lower = manageFilterFuzzy.toLowerCase();
    filteredApps = filteredApps.filter(app => app.scenario.toLowerCase().includes(lower) || app.serviceName.toLowerCase().includes(lower) || app.owner.toLowerCase().includes(lower) || app.domain.toLowerCase().includes(lower));
  }

  const pageSize = 10;
  const totalItems = filteredApps.length;
  const safePage = Math.min(Math.max(manageCurrentPage, 1), Math.ceil(totalItems / pageSize) || 1);
  const paginatedApps = filteredApps.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleDeleteConsumer = (id) => {
    setConfirmDialog({
      isOpen: true, title: '警告：即将删除核心档案', message: '删除该场景后，相关的接口调用授权将被同时解绑。确认要继续吗？',
      onConfirm: () => {
        setConsumers(consumers.filter(c => c.id !== id));
        setRelations(relations.filter(r => r.consumerId !== id)); 
        showToast('应用场景档案及依赖关系已成功删除！');
      }
    });
  };

  return (
    <div className="h-full flex flex-col p-6 animate-in fade-in duration-300 bg-slate-50/50">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <div><h1 className="text-xl font-bold text-slate-800">应用场景资产管理</h1><p className="text-sm text-slate-500 mt-1">全局维护所有调用方业务域、服务名及场景信息 (共 {totalItems} 条配置)</p></div>
          <button onClick={() => openConsumerModal(null)} className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-emerald-700 flex items-center transition-colors"><Plus size={16} className="mr-2"/> 新增场景配置</button>
        </div>
        <div className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
            <input type="text" placeholder="支持按应用域、业务场景、服务名、负责人进行全局检索..." className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-md text-sm transition-all outline-none" value={manageFilterFuzzy} onChange={(e) => setManageFilterFuzzy(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col relative">
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left text-sm whitespace-nowrap min-w-max">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
              <tr><th className="px-5 py-3.5 font-semibold text-slate-700 w-40">应用域</th><th className="px-5 py-3.5 font-semibold text-slate-700">业务场景</th><th className="px-5 py-3.5 font-semibold text-slate-700">应用服务名 (Service)</th><th className="px-5 py-3.5 font-semibold text-slate-700">场景负责人</th><th className="px-5 py-3.5 font-semibold text-slate-700">建档时间</th><th className="px-5 py-3.5 font-semibold text-slate-700 text-center sticky right-0 bg-slate-50 border-l border-slate-200 z-20">操作配置</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedApps.map(app => (
                <tr key={app.id} className="hover:bg-emerald-50/50 transition-colors group">
                  <td className="px-5 py-4"><span className="inline-flex items-center text-slate-700 font-medium"><Globe size={14} className="mr-2 text-slate-400" />{app.domain}</span></td>
                  <td className="px-5 py-4 font-medium text-slate-900">{app.scenario}</td>
                  <td className="px-5 py-4 font-mono text-slate-600 text-xs bg-slate-50 rounded px-2 border border-slate-100">{app.serviceName}</td>
                  <td className="px-5 py-4"><OwnerBadge name={app.owner} /></td>
                  <td className="px-5 py-4 text-slate-500 text-xs font-mono">{app.createTime || '2023-01-01'}</td>
                  <td className="px-5 py-4 text-center sticky right-0 bg-white group-hover:bg-emerald-50/50 border-l border-slate-100 transition-colors z-10">
                     <div className="flex justify-center items-center space-x-3">
                       <button onClick={() => openConsumerModal(app)} className="text-blue-600 font-medium hover:text-blue-800 hover:underline inline-flex items-center text-sm"><Edit size={14} className="mr-1" /> 编辑</button>
                       <div className="w-px h-3 bg-slate-300"></div>
                       <button onClick={() => handleDeleteConsumer(app.id)} className="text-rose-600 font-medium hover:text-rose-800 hover:underline inline-flex items-center text-sm"><Trash2 size={14} className="mr-1" /> 移除</button>
                     </div>
                  </td>
                </tr>
              ))}
              {paginatedApps.length === 0 && <tr><td colSpan="6" className="py-24 text-center text-slate-500"><LayoutGrid size={48} className="mx-auto mb-4 text-slate-300" /><p>未找到匹配的应用场景记录，请先新增</p></td></tr>}
            </tbody>
          </table>
        </div>
        <Pagination total={totalItems} current={safePage} pageSize={pageSize} onChange={setManageCurrentPage} />
      </div>
    </div>
  );
};

const ApiScenarioDrawerContent = () => {
  const { apis, relations, consumers, selectedId } = useContext(AppContext);
  const [detailConsumerId, setDetailConsumerId] = useState(null);

  const api = apis.find(a => a.id === selectedId);
  if (!api) return null;
  const relatedConsumers = relations.filter(r => r.apiId === api.id).map(r => consumers.find(c => c.id === r.consumerId));

  if (detailConsumerId) {
    const consumer = relatedConsumers.find(c => c.id === detailConsumerId);
    const chartData = [{ date: '10-18', count: 450 }, { date: '10-19', count: 520 }, { date: '10-20', count: 480 }, { date: '10-21', count: 610 }, { date: '10-22', count: 590 }, { date: '10-23', count: 830 }, { date: '10-24', count: 720 }];
    const maxCount = Math.max(...chartData.map(d => d.count)) * 1.2; 
    const chartWidth = 700, chartHeight = 160;
    const points = chartData.map((d, i) => `${(i / (chartData.length - 1)) * chartWidth},${chartHeight - (d.count / maxCount) * chartHeight}`).join(' ');
    const areaPoints = `0,${chartHeight} ${points} ${chartWidth},${chartHeight}`;
    const mockLogs = Array.from({length: 6}).map((_, i) => ({ id: `log-${i}`, time: `2023-10-24 14:${50 - i * 5}:23`, service: consumer.serviceName, scenario: consumer.scenario, caller: consumer.owner, duration: Math.floor(Math.random() * 200) + 20, status: Math.random() > 0.1 ? 200 : 500 }));

    return (
      <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
        <div className="flex items-center space-x-3 mb-2">
          <button onClick={() => setDetailConsumerId(null)} className="p-1.5 bg-white border border-slate-200 rounded-md hover:bg-slate-50 text-slate-500 transition-colors"><ArrowLeft size={16} /></button>
          <div className="text-sm font-medium text-slate-600">返回应用场景列表</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
           <div className="text-xs text-slate-500 mb-1">接口调用监控</div>
           <div className="font-semibold text-slate-800 text-lg flex items-center"><Globe size={18} className="mr-2 text-blue-500"/> {consumer.scenario}<span className="mx-3 text-slate-300">|</span><span className="text-sm text-slate-600 font-normal">目标能力：{api.name}</span></div>
           <div className="mt-4 pt-4 border-t border-slate-100"><div className="text-xs font-semibold text-slate-600 mb-2">Token 凭证 (AppKey / AppSecret)</div><TokenCell consumer={consumer} /></div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm p-5">
           <h3 className="text-sm font-bold text-slate-800 flex items-center mb-6"><BarChart3 size={16} className="mr-2 text-indigo-500"/> 近7天调用次数趋势</h3>
           <div className="w-full relative mt-8">
             <svg viewBox={`0 -20 ${chartWidth} ${chartHeight + 20}`} className="w-full h-48 overflow-visible">
               <defs><linearGradient id="lineGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" /><stop offset="100%" stopColor="#6366f1" stopOpacity="0" /></linearGradient></defs>
               <polygon points={areaPoints} fill="url(#lineGradient)" />
               <polyline points={points} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
               {chartData.map((d, i) => {
                  const x = (i / (chartData.length - 1)) * chartWidth;
                  const y = chartHeight - (d.count / maxCount) * chartHeight;
                  return (
                    <g key={i} className="group relative cursor-pointer">
                      <circle cx={x} cy={y} r="4" fill="#fff" stroke="#6366f1" strokeWidth="2.5" className="group-hover:r-[6px] transition-all duration-200" />
                      <rect x={x - 25} y={y - 28} width="50" height="20" rx="4" fill="#1e293b" className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      <text x={x} y={y - 14} textAnchor="middle" className="text-[10px] fill-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">{d.count}</text>
                    </g>
                  )
               })}
             </svg>
             <div className="flex justify-between mt-2 text-xs text-slate-500 font-mono">{chartData.map((d, i) => <div key={i} className="text-center w-8 -ml-4">{d.date}</div>)}</div>
           </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50"><h3 className="text-sm font-bold text-slate-800 flex items-center"><Server size={16} className="mr-2 text-emerald-500"/> 实时调用明细日志</h3></div>
          <table className="w-full text-left text-sm">
            <thead className="bg-white border-b border-slate-100"><tr><th className="px-5 py-3 font-semibold text-slate-600">调用时间</th><th className="px-5 py-3 font-semibold text-slate-600">调用服务</th><th className="px-5 py-3 font-semibold text-slate-600">耗时</th><th className="px-5 py-3 font-semibold text-slate-600">状态</th><th className="px-5 py-3 font-semibold text-slate-600">调用人</th></tr></thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {mockLogs.map(log => (
                <tr key={log.id} className="hover:bg-slate-50"><td className="px-5 py-3 text-slate-500 font-mono text-xs flex items-center"><Clock size={12} className="mr-1.5"/> {log.time}</td><td className="px-5 py-3 font-mono text-slate-600 text-xs">{log.service}</td><td className="px-5 py-3 text-slate-600 text-xs">{log.duration} ms</td><td className="px-5 py-3">{log.status === 200 ? <span className="flex items-center text-emerald-600 text-xs font-medium"><CheckCircle2 size={14} className="mr-1"/> 成功</span> : <span className="flex items-center text-rose-600 text-xs font-medium"><XCircle size={14} className="mr-1"/> 异常</span>}</td><td className="px-5 py-3"><OwnerBadge name={log.caller} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50">
           <h3 className="text-sm font-bold text-slate-800 flex items-center"><Network size={16} className="mr-2 text-blue-500"/> 被调用的业务场景</h3>
        </div>
        {relatedConsumers.length > 0 ? (
          <table className="w-full text-left text-sm">
            <thead className="bg-white border-b border-slate-100"><tr><th className="px-5 py-3 font-semibold text-slate-600">应用域</th><th className="px-5 py-3 font-semibold text-slate-600">具体场景</th><th className="px-5 py-3 font-semibold text-slate-600">Token 凭证</th><th className="px-5 py-3 font-semibold text-slate-600 text-center">操作</th></tr></thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {relatedConsumers.map(c => (
                <tr key={c.id} className="hover:bg-slate-50"><td className="px-5 py-3"><div className="font-medium text-slate-800">{c.domain}</div><div className="text-xs text-slate-500 font-mono mt-0.5 bg-slate-100 inline-block px-1 rounded">{c.serviceName}</div></td><td className="px-5 py-3 text-slate-700">{c.scenario}</td><td className="px-5 py-3"><TokenCell consumer={c} /></td><td className="px-5 py-3 text-center"><button onClick={() => setDetailConsumerId(c.id)} className="text-blue-600 font-medium hover:text-blue-800 hover:underline inline-flex items-center text-sm">调用详情 <ChevronRight size={14} className="ml-0.5" /></button></td></tr>
              ))}
            </tbody>
          </table>
        ) : <div className="bg-white p-10 text-center"><p className="text-slate-600">暂无下游应用调用此接口</p></div>}
      </div>
    </div>
  );
};

const AppCallDetailsDrawerContent = () => {
  const { consumers, selectedId } = useContext(AppContext);
  const consumer = consumers.find(c => c.id === selectedId);
  if (!consumer) return null;

  const chartData = [{ date: '10-18', count: 1250 }, { date: '10-19', count: 1520 }, { date: '10-20', count: 1480 }, { date: '10-21', count: 1810 }, { date: '10-22', count: 1790 }, { date: '10-23', count: 2130 }, { date: '10-24', count: 1920 }];
  const maxCount = Math.max(...chartData.map(d => d.count)) * 1.2;
  const chartWidth = 700, chartHeight = 160;
  const points = chartData.map((d, i) => `${(i / (chartData.length - 1)) * chartWidth},${chartHeight - (d.count / maxCount) * chartHeight}`).join(' ');
  const areaPoints = `0,${chartHeight} ${points} ${chartWidth},${chartHeight}`;
  const mockLogs = Array.from({length: 8}).map((_, i) => ({ id: `log-${i}`, time: `2023-10-24 15:${50 - i * 4}:12`, service: consumer.serviceName, scenario: consumer.scenario, caller: consumer.owner, duration: Math.floor(Math.random() * 300) + 30, status: Math.random() > 0.05 ? 200 : 500 }));

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-300">
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
         <div className="text-xs text-slate-500 mb-1">全局场景监控</div>
         <div className="font-semibold text-slate-800 text-lg flex items-center"><Globe size={18} className="mr-2 text-blue-500"/> {consumer.scenario}<span className="mx-3 text-slate-300">|</span><span className="text-sm text-slate-600 font-normal font-mono">{consumer.serviceName}</span></div>
         <div className="mt-4 pt-4 border-t border-slate-100"><div className="text-xs font-semibold text-slate-600 mb-2">Token 凭证 (AppKey / AppSecret)</div><TokenCell consumer={consumer} /></div>
      </div>
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm p-5">
         <h3 className="text-sm font-bold text-slate-800 flex items-center mb-6"><BarChart3 size={16} className="mr-2 text-indigo-500"/> 近7天总调用次数趋势</h3>
         <div className="w-full relative mt-8">
           <svg viewBox={`0 -20 ${chartWidth} ${chartHeight + 20}`} className="w-full h-48 overflow-visible">
             <defs><linearGradient id="appLineGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" /><stop offset="100%" stopColor="#6366f1" stopOpacity="0" /></linearGradient></defs>
             <polygon points={areaPoints} fill="url(#appLineGradient)" />
             <polyline points={points} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
             {chartData.map((d, i) => {
                const x = (i / (chartData.length - 1)) * chartWidth;
                const y = chartHeight - (d.count / maxCount) * chartHeight;
                return (
                  <g key={i} className="group relative cursor-pointer">
                    <circle cx={x} cy={y} r="4" fill="#fff" stroke="#6366f1" strokeWidth="2.5" className="group-hover:r-[6px] transition-all duration-200" />
                    <rect x={x - 25} y={y - 28} width="50" height="20" rx="4" fill="#1e293b" className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    <text x={x} y={y - 14} textAnchor="middle" className="text-[10px] fill-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">{d.count}</text>
                  </g>
                )
             })}
           </svg>
           <div className="flex justify-between mt-2 text-xs text-slate-500 font-mono">{chartData.map((d, i) => <div key={i} className="text-center w-8 -ml-4">{d.date}</div>)}</div>
         </div>
      </div>
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50"><h3 className="text-sm font-bold text-slate-800 flex items-center"><Server size={16} className="mr-2 text-emerald-500"/> 实时调用明细日志</h3></div>
        <table className="w-full text-left text-sm">
          <thead className="bg-white border-b border-slate-100"><tr><th className="px-5 py-3 font-semibold text-slate-600">调用时间</th><th className="px-5 py-3 font-semibold text-slate-600">调用服务</th><th className="px-5 py-3 font-semibold text-slate-600">耗时</th><th className="px-5 py-3 font-semibold text-slate-600">状态</th><th className="px-5 py-3 font-semibold text-slate-600">调用人</th></tr></thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {mockLogs.map(log => (
              <tr key={log.id} className="hover:bg-slate-50"><td className="px-5 py-3 text-slate-500 font-mono text-xs flex items-center"><Clock size={12} className="mr-1.5"/> {log.time}</td><td className="px-5 py-3 font-mono text-slate-600 text-xs">{log.service}</td><td className="px-5 py-3 text-slate-600 text-xs">{log.duration} ms</td><td className="px-5 py-3">{log.status === 200 ? <span className="flex items-center text-emerald-600 text-xs font-medium"><CheckCircle2 size={14} className="mr-1"/> 成功</span> : <span className="flex items-center text-rose-600 text-xs font-medium"><XCircle size={14} className="mr-1"/> 异常</span>}</td><td className="px-5 py-3"><OwnerBadge name={log.caller} /></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ApiDocModal = () => {
  const { isDocModalOpen, setIsDocModalOpen, docApiId, apis, providers } = useContext(AppContext);
  if (!isDocModalOpen) return null;
  const api = apis.find(a => a.id === docApiId);
  if (!api) return null;
  const provider = providers.find(p => p.id === api.providerId);

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4" style={{ zIndex: 60 }}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
         <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 flex-shrink-0">
            <h2 className="text-lg font-bold text-slate-800 flex items-center"><FileText size={18} className="mr-2 text-indigo-600" /> 接口契约文档</h2>
            <button onClick={() => setIsDocModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
         </div>
         <div className="p-6 overflow-y-auto bg-slate-50/50 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
               <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 font-semibold text-slate-800 flex items-center"><Box size={16} className="mr-2 text-indigo-500" /> 基本信息</div>
               <div className="p-5 grid grid-cols-2 gap-y-4 gap-x-6">
                 <div className="col-span-2"><div className="text-xs text-slate-500 mb-1">接口描述</div><div className="text-sm text-slate-800 font-medium">{api.desc}</div></div>
                 <div className="col-span-2">
                   <div className="text-xs text-slate-500 mb-1">完整请求地址</div>
                   <div className="font-mono text-sm text-slate-800 bg-slate-50 p-2.5 rounded border border-slate-100 flex items-center break-all">
                     <span className={`flex-shrink-0 px-1.5 py-0.5 rounded text-[10px] font-bold text-white mr-2 ${api.method==='GET'?'bg-emerald-500': api.method ? 'bg-blue-500' : 'bg-slate-400'}`}>{api.method || '未知'}</span>
                     {api.publicDomain}{api.url}
                   </div>
                 </div>
                 <div><div className="text-xs text-slate-500 mb-1">归属能力域</div><div className="text-sm text-slate-800">{provider?.name}</div></div>
                 <div><div className="text-xs text-slate-500 mb-1">当前状态</div><div><StatusBadge status={api.status} /></div></div>
                 <div><div className="text-xs text-slate-500 mb-1">接口版本</div><div className="text-sm font-mono text-slate-800">{api.version}</div></div>
                 <div><div className="text-xs text-slate-500 mb-1">接口负责人</div><div className="text-sm text-slate-800">{api.owner}</div></div>
               </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
               <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 font-semibold text-slate-800 flex items-center"><ArrowUpRight size={16} className="mr-2 text-blue-500" /> 请求参数 (Request)</div>
               {api.requestParams ? (
                 <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50/50 border-b border-slate-200 text-slate-500"><tr><th className="px-5 py-2 font-medium">参数名</th><th className="px-5 py-2 font-medium">类型</th><th className="px-5 py-2 font-medium">必填</th><th className="px-5 py-2 font-medium">说明</th></tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {api.requestParams.map((p, i) => (<tr key={i}><td className="px-5 py-2.5 font-mono text-slate-800">{p.name}</td><td className="px-5 py-2.5 text-blue-600 font-mono text-xs">{p.type}</td><td className="px-5 py-2.5"><span className={p.required === '是' ? 'text-rose-500 font-semibold' : 'text-slate-400'}>{p.required}</span></td><td className="px-5 py-2.5 text-slate-600">{p.desc}</td></tr>))}
                    </tbody>
                 </table>
               ) : <div className="p-5 text-sm text-slate-400 text-center">暂无请求参数定义</div>}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
               <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 font-semibold text-slate-800 flex items-center"><Code2 size={16} className="mr-2 text-emerald-500" /> 响应参数 (Response)</div>
               {api.responseParams ? (
                 <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50/50 border-b border-slate-200 text-slate-500"><tr><th className="px-5 py-2 font-medium">参数名</th><th className="px-5 py-2 font-medium">类型</th><th className="px-5 py-2 font-medium">说明</th></tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {api.responseParams.map((p, i) => (<tr key={i}><td className="px-5 py-2.5 font-mono text-slate-800">{p.name}</td><td className="px-5 py-2.5 text-emerald-600 font-mono text-xs">{p.type}</td><td className="px-5 py-2.5 text-slate-600">{p.desc}</td></tr>))}
                    </tbody>
                 </table>
               ) : <div className="p-5 text-sm text-slate-400 text-center">暂无响应参数定义</div>}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
               <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 font-semibold text-slate-800 flex items-center"><FileText size={16} className="mr-2 text-slate-500" /> 响应示例 (Example)</div>
               {api.responseExample ? <pre className="p-5 font-mono text-xs text-slate-700 bg-slate-50 overflow-x-auto m-0 leading-relaxed">{api.responseExample}</pre> : <div className="p-5 text-sm text-slate-400 text-center">暂无示例</div>}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
               <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 font-semibold text-slate-800 flex items-center"><AlertCircle size={16} className="mr-2 text-rose-500" /> 错误代码 (Error Codes)</div>
               {api.errorCodes ? (
                 <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50/50 border-b border-slate-200 text-slate-500"><tr><th className="px-5 py-2 font-medium w-1/3">错误码</th><th className="px-5 py-2 font-medium">描述</th></tr></thead>
                    <tbody className="divide-y divide-slate-100">
                      {api.errorCodes.map((e, i) => (<tr key={i}><td className="px-5 py-2.5 font-mono text-rose-600 font-semibold">{e.code}</td><td className="px-5 py-2.5 text-slate-600">{e.msg}</td></tr>))}
                    </tbody>
                 </table>
               ) : <div className="p-5 text-sm text-slate-400 text-center">无特殊错误代码约定</div>}
            </div>
         </div>
      </div>
    </div>
  );
};

const AppDependenciesModal = () => {
  const { isAppDepsModalOpen, setIsAppDepsModalOpen, depsConsumerId, consumers, relations, apis, providers, openDocModal } = useContext(AppContext);
  if (!isAppDepsModalOpen) return null;
  const consumer = consumers.find(c => c.id === depsConsumerId);
  if (!consumer) return null;

  const relationApiIds = relations.filter(r => r.consumerId === consumer.id).map(r => r.apiId);
  const relatedApis = apis.filter(a => relationApiIds.includes(a.id));

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4" style={{ zIndex: 60 }}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
         <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 flex-shrink-0">
            <div>
              <h2 className="text-lg font-bold text-slate-800 flex items-center"><Layers size={18} className="mr-2 text-emerald-600" /> 依赖的能力详情</h2>
              <p className="text-xs text-slate-500 mt-1">当前业务场景：<strong className="text-slate-700">{consumer.scenario}</strong></p>
            </div>
            <button onClick={() => setIsAppDepsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
         </div>
         <div className="flex-1 overflow-auto bg-slate-50/50 p-6">
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
                  <tr><th className="px-5 py-3.5 font-semibold text-slate-700">能力域</th><th className="px-5 py-3.5 font-semibold text-slate-700">能力点</th><th className="px-5 py-3.5 font-semibold text-slate-700">接口描述</th><th className="px-5 py-3.5 font-semibold text-slate-700">公网域名</th><th className="px-5 py-3.5 font-semibold text-slate-700">接口地址</th><th className="px-5 py-3.5 font-semibold text-slate-700">版本</th><th className="px-5 py-3.5 font-semibold text-slate-700">状态</th><th className="px-5 py-3.5 font-semibold text-slate-700">负责人</th><th className="px-5 py-3.5 font-semibold text-slate-700 text-center sticky right-0 bg-slate-50 border-l border-slate-200 z-20">操作</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {relatedApis.length > 0 ? relatedApis.map(api => {
                    const provider = providers.find(p => p.id === api.providerId);
                    return (
                      <tr key={api.id} className="hover:bg-slate-50/80 transition-colors group">
                        <td className="px-5 py-4"><span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border ${provider?.color || 'bg-slate-100 text-slate-700'}`}>{provider?.name?.split(' ')[0]}</span></td>
                        <td className="px-5 py-4 font-medium text-slate-900">{api.name}</td><td className="px-5 py-4 text-slate-500 max-w-[120px] truncate" title={api.desc}>{api.desc}</td><td className="px-5 py-4 font-mono text-slate-600 text-xs">{api.publicDomain}</td><td className="px-5 py-4 font-mono text-slate-600 text-xs">{api.url}</td><td className="px-5 py-4 font-mono text-slate-600 text-xs">{api.version}</td><td className="px-5 py-4"><StatusBadge status={api.status} /></td><td className="px-5 py-4"><OwnerBadge name={api.owner} /></td>
                        <td className="px-5 py-4 text-center sticky right-0 bg-white group-hover:bg-slate-50/80 border-l border-slate-100 transition-colors z-10">
                          <button onClick={() => openDocModal(api.id)} className="text-indigo-600 font-medium hover:text-indigo-800 hover:underline inline-flex items-center text-sm"><FileText size={14} className="mr-1" /> 接口文档</button>
                        </td>
                      </tr>
                    );
                  }) : <tr><td colSpan="9" className="py-16 text-center text-slate-500"><Layers size={32} className="mx-auto mb-3 text-slate-300" /><p>该场景暂未依赖任何底层能力</p></td></tr>}
                </tbody>
              </table>
            </div>
         </div>
      </div>
    </div>
  );
};

const RegisterModal = () => {
  const { isRegisterModalOpen, setIsRegisterModalOpen, apis, setApis, providers, setProviders, consumers, setConsumers, relations, setRelations, currentUser, showToast, setUploadResult } = useContext(AppContext);
  const [tab, setTab] = useState('bulk');
  const fileInputRef = useRef(null);

  if (!isRegisterModalOpen) return null;

  const handleSingleSubmit = (e) => {
    e.preventDefault();
    const newApi = {
      id: `api${Date.now()}`, name: e.target.name.value, providerId: e.target.providerId.value,
      url: e.target.url.value, publicDomain: e.target.publicDomain.value, method: 'POST',
      version: e.target.version.value || 'v1.0', owner: currentUser, status: '规划中', desc: e.target.desc.value,
    };
    setApis([...apis, newApi]);
    setIsRegisterModalOpen(false);
    showToast('单个接口注册成功！');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.csv')) {
      showToast('格式错误！请将 Excel (.xlsx) 文件“另存为” CSV 格式后再上传。', 'error');
      e.target.value = ''; return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target.result;
      const rows = parseCSV(text).filter(row => row.join('').trim() !== '');
      
      if (rows.length <= 1) { showToast('文件为空、解析失败或只包含表头。', 'error'); e.target.value = ''; return; }

      const newProvidersMap = new Map(); providers.forEach(p => newProvidersMap.set(p.name.split(' ')[0], p));
      const newApisMap = new Map(); apis.forEach(a => newApisMap.set(a.url, a)); 
      const newConsumersMap = new Map(); consumers.forEach(c => newConsumersMap.set(`${c.serviceName}-${c.scenario}`, c));
      const newRelationsSet = new Set(); relations.forEach(r => newRelationsSet.add(`${r.apiId}-${r.consumerId}`));

      let addedProviders = 0, addedApis = 0, addedConsumers = 0;

      for (let i = 1; i < rows.length; i++) {
         const cols = rows[i];
         if (cols.length < 5) continue;
         const safeGet = (index) => cols[index] ? cols[index].trim().replace(/^"|"$/g, '') : '';

         const pName = safeGet(0) || '默认域'; const apiName = safeGet(1) || '未命名接口';
         const apiDesc = safeGet(2); const publicDomain = safeGet(3); const url = safeGet(4);
         const version = safeGet(5) || 'V1.0'; const docUrl = safeGet(6); const apiOwner = safeGet(7);
         const status = safeGet(8) || '已上线'; const cDomain = safeGet(9); const cScenario = safeGet(10);
         const cServiceName = safeGet(11); const cOwner = safeGet(12);

         if(!url) continue;

         let provider = newProvidersMap.get(pName);
         if (!provider) {
             provider = { id: `p_${Date.now()}_${Math.random().toString(36).substr(2,4)}`, name: pName, owner: apiOwner, color: 'bg-slate-100 text-slate-700 border-slate-200' };
             newProvidersMap.set(pName, provider); addedProviders++;
         }

         let api = newApisMap.get(url);
         if (!api) {
             api = {
                 id: `api_${Date.now()}_${Math.random().toString(36).substr(2,4)}`, providerId: provider.id,
                 name: apiName, publicDomain: publicDomain, url: url, method: 'GET', version: version,
                 owner: apiOwner, status: status, desc: apiDesc, docUrl: docUrl !== '暂无' ? docUrl : ''
             };
             newApisMap.set(url, api); addedApis++;
         }

         if (cServiceName && cScenario) {
             const consumerKey = `${cServiceName}-${cScenario}`;
             let consumer = newConsumersMap.get(consumerKey);
             if (!consumer) {
                 consumer = {
                     id: `c_${Date.now()}_${Math.random().toString(36).substr(2,4)}`, domain: cDomain || '默认应用', scenario: cScenario,
                     serviceName: cServiceName, owner: cOwner || apiOwner, appKey: `ak_${Math.random().toString(36).substr(2, 8)}`, appSecret: `sk_${Math.random().toString(36).substr(2, 16)}`
                 };
                 newConsumersMap.set(consumerKey, consumer); addedConsumers++;
             }
             newRelationsSet.add(`${api.id}-${consumer.id}`);
         }
      }

      setProviders(Array.from(newProvidersMap.values()));
      setApis(Array.from(newApisMap.values()));
      setConsumers(Array.from(newConsumersMap.values()));
      
      setRelations(Array.from(newRelationsSet).map(key => {
          const [apiId, consumerId] = key.split('-'); return { apiId, consumerId };
      }));

      e.target.value = '';
      setIsRegisterModalOpen(false);
      setUploadResult({ addedProviders, addedApis, addedConsumers });
    };
    reader.readAsText(file, 'gbk'); 
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4" style={{ zIndex: 60 }}>
      <div className="bg-white rounded-xl shadow-2xl w-[600px] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 flex-shrink-0">
          <h2 className="text-lg font-bold text-slate-800 flex items-center"><PlusCircle size={18} className="mr-2 text-blue-600" /> 能力接口注册</h2>
          <button onClick={() => setIsRegisterModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>
        <div className="flex border-b border-slate-200">
           <button onClick={() => setTab('bulk')} className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${tab==='bulk' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>CSV 模板批量导入</button>
          <button onClick={() => setTab('single')} className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${tab==='single' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}>手动单个注册</button>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {tab === 'single' ? (
            <form onSubmit={handleSingleSubmit} className="space-y-4">
               <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs text-slate-500 mb-1">能力点(接口名)</label><input name="name" required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="例如：查询用户等级" /></div>
                <div><label className="block text-xs text-slate-500 mb-1">归属能力域</label><select name="providerId" required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:border-blue-500 focus:outline-none bg-white">{providers.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
                <div><label className="block text-xs text-slate-500 mb-1">接口版本</label><input name="version" required defaultValue="v1.0" className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none" placeholder="例如：v1.0" /></div>
                <div></div>
                <div><label className="block text-xs text-slate-500 mb-1">公网域名</label><input name="publicDomain" required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none" placeholder="https://api..." /></div>
                <div><label className="block text-xs text-slate-500 mb-1">接口地址</label><input name="url" required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none" placeholder="/api/v1/..." /></div>
                <div className="col-span-2"><label className="block text-xs text-slate-500 mb-1">接口描述</label><textarea name="desc" rows="3" required className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="详细描述该能力点的作用..."></textarea></div>
              </div>
              <div className="pt-4 flex justify-end space-x-3"><button type="button" onClick={() => setIsRegisterModalOpen(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">取消</button><button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">确认注册</button></div>
            </form>
          ) : (
            <div className="text-center py-8">
              <input type="file" accept=".csv" ref={fileInputRef} onChange={handleFileUpload} style={{ display: 'none' }} />
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer flex flex-col items-center" onClick={() => fileInputRef.current.click()}>
                <FileSpreadsheet size={48} className="text-blue-400 mb-4" />
                <p className="text-slate-700 font-medium mb-1">点击选择 CSV 模板文件</p>
                <p className="text-slate-500 text-xs mb-3">基于接口地址和调用服务名自动完成去重处理</p>
                <button type="button" className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors inline-flex items-center shadow-sm"><Upload size={16} className="mr-2"/> 选取 CSV 文件</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ApplyModal = () => {
  const { isApplyModalOpen, setIsApplyModalOpen, applyApiId, apis, consumers, relations, setRelations, showToast } = useContext(AppContext);
  if (!isApplyModalOpen) return null;

  const targetApi = apis.find(a => a.id === applyApiId);
  const groupedConsumers = consumers.reduce((acc, c) => {
      if(!acc[c.domain]) acc[c.domain] = [];
      acc[c.domain].push(c);
      return acc;
  }, {});

  const handleSubmit = (e) => {
    e.preventDefault();
    const consumerId = e.target.consumerId.value;
    if (relations.some(r => r.apiId === applyApiId && r.consumerId === consumerId)) {
      showToast('该应用场景已接入此接口能力，请勿重复申请！', 'error'); return;
    }
    setRelations([...relations, { apiId: applyApiId, consumerId }]);
    setIsApplyModalOpen(false);
    showToast(`已成功将业务场景绑定至【${targetApi?.name}】能力！`);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4" style={{ zIndex: 60 }}>
      <div className="bg-white rounded-xl shadow-2xl w-[500px] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-emerald-50 text-emerald-800 flex-shrink-0">
          <h2 className="text-lg font-bold flex items-center"><Link2 size={18} className="mr-2 text-emerald-600" /> 申请接入接口能力</h2>
          <button onClick={() => setIsApplyModalOpen(false)} className="text-emerald-600 hover:text-emerald-800"><X size={20}/></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded p-3 text-sm text-slate-600 flex items-center">
            <Box size={16} className="text-slate-400 mr-2 flex-shrink-0"/>
            <span>为应用申请接入接口：<strong className="text-slate-800">{targetApi?.name}</strong></span>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">选择预申请的业务场景档案 <span className="text-rose-500">*</span></label>
            <select name="consumerId" required className="w-full border border-slate-300 rounded-md px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none bg-white shadow-sm cursor-pointer">
              <option value="">-- 请下拉选择提前维护好的业务场景 --</option>
              {Object.entries(groupedConsumers).map(([domain, list]) => (
                <optgroup key={domain} label={`【${domain}】`} className="bg-slate-50 text-slate-500 font-semibold mt-2">
                  {list.map(c => <option key={c.id} value={c.id} className="bg-white text-slate-800 font-normal">{c.scenario} ({c.serviceName})</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="pt-4 flex justify-end space-x-3 border-t border-slate-100">
            <button type="button" onClick={() => setIsApplyModalOpen(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">取消</button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-colors">确认绑定</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// 7. 顶层根应用 (Provider Wrapping)
// ==========================================
export default function App() {
  const [activeMenu, setActiveMenu] = useState('apis'); 
  const [globalSearch, setGlobalSearch] = useState(''); 
  const [currentUser, setCurrentUser] = useState('孙业'); 
  
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [apis, setApis] = useState(INITIAL_APIS);
  const [consumers, setConsumers] = useState(INITIAL_CONSUMERS);
  const [relations, setRelations] = useState(INITIAL_RELATIONS);

  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, title: '', message: '', onConfirm: null });
  const [uploadResult, setUploadResult] = useState(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState(null); 
  const [selectedId, setSelectedId] = useState(null);

  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyApiId, setApplyApiId] = useState(null);

  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [docApiId, setDocApiId] = useState(null);

  const [isAppDepsModalOpen, setIsAppDepsModalOpen] = useState(false);
  const [depsConsumerId, setDepsConsumerId] = useState(null);

  const [isConsumerModalOpen, setIsConsumerModalOpen] = useState(false);
  const [editingConsumer, setEditingConsumer] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3500);
  };

  const openDrawer = (type, id) => {
    setDrawerType(type);
    setSelectedId(id);
    setDrawerOpen(true);
  };

  const openApplyModal = (apiId) => {
    setApplyApiId(apiId);
    setIsApplyModalOpen(true);
  };

  const openDocModal = (apiId) => {
    setDocApiId(apiId);
    setIsDocModalOpen(true);
  };

  const openAppDepsModal = (consumerId) => {
    setDepsConsumerId(consumerId);
    setIsAppDepsModalOpen(true);
  };

  const openConsumerModal = (consumer = null) => {
    setEditingConsumer(consumer);
    setIsConsumerModalOpen(true);
  };

  const ctx = {
    activeMenu, setActiveMenu, globalSearch, setGlobalSearch, currentUser, setCurrentUser,
    providers, setProviders, apis, setApis, consumers, setConsumers, relations, setRelations,
    toast, setToast, confirmDialog, setConfirmDialog, uploadResult, setUploadResult,
    drawerOpen, setDrawerOpen, drawerType, setDrawerType, selectedId, setSelectedId,
    isRegisterModalOpen, setIsRegisterModalOpen, isApplyModalOpen, setIsApplyModalOpen, applyApiId, setApplyApiId,
    isDocModalOpen, setIsDocModalOpen, docApiId, setDocApiId, isAppDepsModalOpen, setIsAppDepsModalOpen, depsConsumerId, setDepsConsumerId,
    isConsumerModalOpen, setIsConsumerModalOpen, editingConsumer, setEditingConsumer,
    showToast, openDrawer, openApplyModal, openDocModal, openAppDepsModal, openConsumerModal
  };

  return (
    <AppContext.Provider value={ctx}>
      <div className="flex flex-col h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden relative">
        <GlobalToast />
        <ConfirmModal />
        <UploadResultModal />
        <ApiDocModal />
        <AppDependenciesModal />
        <RegisterModal />
        <ApplyModal />
        <ConsumerFormModal />
        
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0 z-10 shadow-sm relative">
          <div className="flex items-center space-x-8 h-full">
            <div className="flex items-center">
              <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center mr-3 shadow-md shadow-blue-200"><Network size={16} className="text-white" /></div>
              <span className="text-base font-bold text-slate-800 tracking-wide">能力地图系统</span>
            </div>

            <nav className="flex items-center space-x-2 h-full pt-1">
              <button onClick={() => setActiveMenu('stats')} className={`h-full px-4 flex items-center border-b-2 font-medium text-sm transition-colors ${activeMenu === 'stats' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'}`}><PieChart size={16} className="mr-2" /> 统计概览</button>
              <button onClick={() => setActiveMenu('apis')} className={`h-full px-4 flex items-center border-b-2 font-medium text-sm transition-colors ${activeMenu === 'apis' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'}`}><Box size={16} className="mr-2" /> 全域能力清单</button>
              <button onClick={() => setActiveMenu('apps')} className={`h-full px-4 flex items-center border-b-2 font-medium text-sm transition-colors ${activeMenu === 'apps' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'}`}><LayoutGrid size={16} className="mr-2" /> 业务场景依赖</button>
              <button onClick={() => setActiveMenu('app_manage')} className={`h-full px-4 flex items-center border-b-2 font-medium text-sm transition-colors ${activeMenu === 'app_manage' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'}`}><AppWindow size={16} className="mr-2" /> 应用场景管理</button>
            </nav>
          </div>

          <div className="flex items-center space-x-6">
            <div className="relative">
               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={14} />
               <input type="text" placeholder="全局搜索..." className="w-48 pl-8 pr-4 py-1.5 bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-full text-xs transition-all outline-none" value={globalSearch} onChange={(e) => setGlobalSearch(e.target.value)} />
            </div>
            <div className="flex items-center space-x-3 border-l border-slate-200 pl-6">
              <span className="text-xs text-slate-400">当前测试账号:</span>
              <select className="bg-slate-100 text-slate-700 text-sm font-semibold rounded-md px-2 py-1 outline-none cursor-pointer border hover:border-blue-300" value={currentUser} onChange={(e) => setCurrentUser(e.target.value)}>
                <option value="孙业">孙业 (QTS / 算法)</option>
                <option value="肖海杰">肖海杰 (商家)</option>
                <option value="李托托">李托托 (大数据)</option>
                <option value="架构师_EA">架构师_EA (全部可见)</option>
              </select>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-hidden relative">
          {activeMenu === 'stats' && <StatsView />}
          {activeMenu === 'apis' && <ApiTableView />}
          {activeMenu === 'apps' && <AppTableView />}
          {activeMenu === 'app_manage' && <AppManageView />}
        </main>

        <Drawer 
          isOpen={drawerOpen} 
          onClose={() => setDrawerOpen(false)}
          title={drawerType === 'api-scenario' ? '接口影响面与调用监控' : drawerType === 'app-call-details' ? '业务场景调用详情' : ''}
          subtitle={drawerType === 'api-scenario' ? '下游消费方链路与实时调用分析' : drawerType === 'app-call-details' ? '场景调用监控与实时日志' : ''}
          icon={drawerType === 'api-scenario' ? <Network /> : <Activity />}
        >
          {drawerType === 'api-scenario' && <ApiScenarioDrawerContent />}
          {drawerType === 'app-call-details' && <AppCallDetailsDrawerContent />}
        </Drawer>
      </div>
    </AppContext.Provider>
  );
}