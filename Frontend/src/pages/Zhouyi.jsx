import React from 'react';
import { useEffect } from 'react';
import UserInfoCard from '../components/Zhouyi/UserInfoCard.jsx';
import SolarTermsCard from '../components/Zhouyi/SolarTermsCard.jsx';
import FiveElementsChart from '../components/Zhouyi/FiveElementsChart.jsx';
import BaziTable from '../components/Zhouyi/BaziTable.jsx';
import BaziAnalysisCard from '../components/Zhouyi/BaziAnalysisCard.jsx';
import AlmanacCard  from '../components/Zhouyi/HuangliCard.jsx';
import '../styles/ZhouyiStyle/Zhouyi.css';

const Zhouyi = () => {

    useEffect(() => {
        // 1. 清除上一个用户可能残留的本地缓存
        sessionStorage.removeItem('hasRefreshedZhouyi');
        sessionStorage.removeItem('zhouyiEntries');
        localStorage.removeItem('zhouyiEntries');
        // 如果有 ServiceWorker 缓存，也可以这么清：
        if (window.caches) {
          window.caches.keys().then(names =>
            names.forEach(name => window.caches.delete(name))
          );
        }
    
        // 2. 带时间戳强制“cache-busting”刷新，只执行一次
        if (!sessionStorage.getItem('zh_reload_done')) {
          sessionStorage.setItem('zh_reload_done', '1');
          // 增加 ?t= 时间戳，避免浏览器命中 HTTP 缓存
          const newUrl =
            window.location.pathname + '?t=' + Date.now() + window.location.hash;
          window.location.replace(newUrl);
        }
      }, []);
      
      return (
        <div className="app-container">
            <div className="Zhouyi-container">
                <div className="grid total-row-grid gap-6">
                    <div className="block gap-6">
                        <UserInfoCard />
                        <SolarTermsCard />
                        <FiveElementsChart />
                    </div>
                    <div className="block gap-6">
                        <div className="grid top-row-grid gap-6">
                            <BaziAnalysisCard />
                            <AlmanacCard />
                        </div>
                    </div>
                        
                </div>
            </div>
        </div>

      );
    };

    export default Zhouyi;