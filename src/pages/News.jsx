import React from 'react';
import { Newspaper, Calendar, ExternalLink, MessageSquare, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import Card from '../components/ui/Card';

const News = () => {
  const news = [
    {
      id: 1,
      title: "Reliance to invest $10 Billion in Green Energy sector over next 3 years",
      source: "Reuters",
      time: "2 hours ago",
      sentiment: "Positive",
      impact: "High",
      summary: "Reliance Industries Chairman announced a massive investment plan to transition towards sustainable energy, boosting investor confidence."
    },
    {
      id: 2,
      title: "IT Stocks see correction as US Fed hints at prolonged high interest rates",
      source: "Bloomberg",
      time: "5 hours ago",
      sentiment: "Negative",
      impact: "Medium",
      summary: "Tech giants like TCS and Infosys dropped by 2% following the Federal Reserve's hawkish stance on inflation control."
    },
    {
      id: 3,
      title: "HDFC Bank Q4 Results: Net profit grows 18% YoY, missing street estimates slightly",
      source: "Economic Times",
      time: "1 day ago",
      sentiment: "Neutral",
      impact: "Low",
      summary: "Despite robust growth, the private lender's margins were under pressure, leading to a mixed reaction from institutional investors."
    },
    {
      id: 4,
      title: "Stock Market: Sensex crosses 74,000 mark for the first time in history",
      source: "CNBC TV18",
      time: "1 day ago",
      sentiment: "Positive",
      impact: "High",
      summary: "The Indian stock market hit a record high driven by strong domestic inflows and positive global cues."
    }
  ];

  const getSentimentColor = (sentiment) => {
    switch(sentiment) {
      case 'Positive': return 'text-profit bg-profit/10 border-profit/20';
      case 'Negative': return 'text-loss bg-loss/10 border-loss/20';
      default: return 'text-slate-400 bg-white/5 border-panel';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch(sentiment) {
      case 'Positive': return <TrendingUp size={14} />;
      case 'Negative': return <TrendingDown size={14} />;
      default: return <Minus size={14} />;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Newspaper className="text-primary-500" size={32} />
            Market News & Sentiment
          </h1>
          <p className="text-slate-400 mt-2">Stay updated with the latest market news and AI-driven sentiment analysis.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {news.map((item) => (
          <Card key={item.id} hover className="flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary-400 px-2 py-0.5 bg-primary-500/10 rounded border border-primary-500/20">
                  {item.source}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Calendar size={12} /> {item.time}
                </span>
              </div>
              <div className={`px-2 py-1 rounded-md border text-[10px] font-bold flex items-center gap-1 ${getSentimentColor(item.sentiment)}`}>
                {getSentimentIcon(item.sentiment)} {item.sentiment}
              </div>
            </div>
            
            <h2 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors cursor-pointer">
              {item.title}
            </h2>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              {item.summary}
            </p>
            
            <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center">
              <div className="flex gap-4">
                <button className="text-xs text-slate-500 hover:text-white flex items-center gap-1 transition-colors">
                  <MessageSquare size={14} /> 24 Comments
                </button>
                <span className="text-xs text-slate-500 flex items-center gap-1">
                   Impact: <span className={item.impact === 'High' ? 'text-primary-400 font-bold' : 'text-slate-400'}>{item.impact}</span>
                </span>
              </div>
              <button className="text-primary-400 hover:text-primary-300 transition-colors">
                <ExternalLink size={16} />
              </button>
            </div>
          </Card>
        ))}
      </div>
      
      <Card className="bg-primary-900/10 border-primary-500/20 p-8 text-center">
        <h3 className="text-xl font-bold text-white mb-2">Want more personalized news?</h3>
        <p className="text-slate-400 mb-6 max-w-lg mx-auto text-sm">Our AI can curate news specifically for the stocks in your portfolio and watchlist. Enable smart notifications now.</p>
        <button className="btn-primary">Enable AI Curation</button>
      </Card>
    </div>
  );
};

export default News;
