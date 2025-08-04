import React, { useState, useEffect } from 'react';
import './App.css';

// ルーンのインターフェース定義
interface Rune {
  symbol: string;
  name: string;
  meaning: string;
  description: string;
  keywords: string[];
  reverseMeaning: string;
  reverseDescription: string;
  reverseKeywords: string[];
}

// ルーンデータ
const runes: Rune[] = [
  {
    symbol: 'ᚠ',
    name: 'フェフ (Fehu)',
    meaning: '富と成功',
    description: 'あなたの努力が実を結び、物質的・精神的な豊かさがもたらされます。新しいチャンスが現れ、成功への道筋が見えてきます。',
    keywords: ['豊かさ', '成功', '繁栄', '報酬', '成果'],
    reverseMeaning: '損失と停滞',
    reverseDescription: '計画の見直しが必要な時期です。無駄遣いに注意し、現在の資源を大切にしましょう。焦らず慎重に行動することが大切です。',
    reverseKeywords: ['損失', '浪費', '停滞', '失敗', '欠乏']
  },
  {
    symbol: 'ᚢ',
    name: 'ウルズ (Uruz)',
    meaning: '力と勇気',
    description: '内なる力が湧き上がり、困難に立ち向かう勇気が与えられます。健康と活力に満ち、新しい挑戦への準備が整っています。',
    keywords: ['力', '勇気', '健康', '活力', '決断力'],
    reverseMeaning: '弱さと迷い',
    reverseDescription: '今は休息と回復の時です。無理をせず、体調管理に気を配りましょう。決断は急がず、十分に考える時間を取ってください。',
    reverseKeywords: ['疲労', '迷い', '病気', '弱さ', '優柔不断']
  },
  {
    symbol: 'ᚦ',
    name: 'スリサズ (Thurisaz)',
    meaning: '保護と防御',
    description: '強力な守護のエネルギーに包まれています。敵や障害から身を守り、安全な場所にいることができます。慎重さが幸運を呼びます。',
    keywords: ['保護', '防御', '安全', '警戒', '慎重'],
    reverseMeaning: '脆弱性と危険',
    reverseDescription: '注意深く行動する必要があります。リスクを避け、信頼できる人のアドバイスを求めましょう。急な決断は控えることが賢明です。',
    reverseKeywords: ['危険', '脆弱', '攻撃', '無防備', '軽率']
  },
  {
    symbol: 'ᚨ',
    name: 'アンスズ (Ansuz)',
    meaning: '知識とメッセージ',
    description: '重要な知識や情報があなたに届けられます。コミュニケーションが活発になり、学びの機会に恵まれます。直感を信じて行動しましょう。',
    keywords: ['知識', 'メッセージ', '学習', '直感', 'コミュニケーション'],
    reverseMeaning: '誤解と混乱',
    reverseDescription: '情報の真偽を慎重に見極める必要があります。誤解を避けるため、明確なコミュニケーションを心がけましょう。',
    reverseKeywords: ['誤解', '混乱', '嘘', '無知', '沈黙']
  },
  {
    symbol: 'ᚱ',
    name: 'ライズ (Raidho)',
    meaning: '旅と移動',
    description: '人生の新しい段階への移行の時です。物理的または精神的な旅が始まり、成長と発見の機会が待っています。変化を恐れずに進みましょう。',
    keywords: ['旅', '移動', '変化', '成長', '発見'],
    reverseMeaning: '停滞と遅延',
    reverseDescription: '計画の遅れや予期しない障害に直面するかもしれません。今は忍耐の時、適切なタイミングを待つことが重要です。',
    reverseKeywords: ['停滞', '遅延', '障害', '孤立', '退歩']
  },
  {
    symbol: '⬜',
    name: 'ブランクルーン',
    meaning: '運命と未知',
    description: '運命の神秘的な力が働いています。既知の枠を超えた可能性が開かれ、予想外の展開が待っています。宇宙の流れに身を委ねましょう。',
    keywords: ['運命', '未知', '神秘', '可能性', '宇宙の意志'],
    reverseMeaning: '混沌と不確実性',
    reverseDescription: '不確実な状況が続きますが、これも成長の一部です。焦らず、内なる声に耳を傾けながら、一歩ずつ前進してください。',
    reverseKeywords: ['混沌', '不確実', '恐れ', '迷い', '未解決']
  }
];

// 星空背景コンポーネント
const StarryBackground: React.FC = () => {
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 100; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          delay: Math.random() * 3
        });
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-amber-300 rounded-full star-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            '--delay': `${star.delay}s`
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

// 流れ星コンポーネント
const ShootingStar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        setVisible(true);
        setTimeout(() => setVisible(false), 3000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 w-2 h-24 shooting-star-trail animate-shooting-star pointer-events-none" />
  );
};

// 魔法のオーブコンポーネント
const MagicalOrbs: React.FC = () => {
  const orbs = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    size: Math.random() * 20 + 10,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: i * 0.5
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb) => (
        <div
          key={orb.id}
          className="absolute rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-20 animate-float"
          style={{
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            animationDelay: `${orb.delay}s`
          }}
        />
      ))}
    </div>
  );
};

// ラディッシュ占い師キャラクターコンポーネント
const RadishFortuneTeller: React.FC<{ isReading: boolean }> = ({ isReading }) => {
  return (
    <div className={`transition-all duration-1000 ${isReading ? 'animate-pulse-gold' : 'animate-float'}`}>
      <svg width="120" height="150" viewBox="0 0 120 150" className="drop-shadow-2xl">
        {/* 帽子 */}
        <path
          d="M30 40 Q60 10 90 40 L85 50 Q60 35 35 50 Z"
          fill="#4c1d95"
          stroke="#fbbf24"
          strokeWidth="2"
        />
        <circle cx="75" cy="35" r="3" fill="#fbbf24" className="animate-twinkle" />
        
        {/* ラディッシュ本体（頭） */}
        <ellipse cx="60" cy="70" rx="25" ry="30" fill="#e5646e" stroke="#b02d3a" strokeWidth="2" />
        
        {/* 顔 */}
        <circle cx="52" cy="65" r="3" fill="#1f2937" />
        <circle cx="68" cy="65" r="3" fill="#1f2937" />
        <path d="M55 75 Q60 80 65 75" stroke="#1f2937" strokeWidth="2" fill="none" />
        
        {/* ひげ */}
        <path d="M45 78 Q40 82 35 80" stroke="#e5e7eb" strokeWidth="1" />
        <path d="M75 78 Q80 82 85 80" stroke="#e5e7eb" strokeWidth="1" />
        
        {/* 葉っぱ（手の代わり） */}
        <path
          d="M35 90 Q25 85 20 95 Q25 105 35 100"
          fill="#22c55e"
          stroke="#16a34a"
          strokeWidth="1"
          className={isReading ? 'animate-sparkle' : ''}
        />
        <path
          d="M85 90 Q95 85 100 95 Q95 105 85 100"
          fill="#22c55e" 
          stroke="#16a34a"
          strokeWidth="1"
          className={isReading ? 'animate-sparkle' : ''}
        />
        
        {/* 胴体（根の部分） */}
        <ellipse cx="60" cy="120" rx="15" ry="25" fill="#f87171" stroke="#dc2626" strokeWidth="1" />
        
        {/* 魔法のオーラ */}
        {isReading && (
          <>
            <circle cx="30" cy="60" r="4" fill="#fbbf24" opacity="0.6" className="animate-twinkle animate-delay-1" />
            <circle cx="90" cy="80" r="3" fill="#a855f7" opacity="0.6" className="animate-twinkle animate-delay-2" />
            <circle cx="45" cy="45" r="2" fill="#06d6a0" opacity="0.6" className="animate-twinkle animate-delay-3" />
            <circle cx="75" cy="105" r="3" fill="#f59e0b" opacity="0.6" className="animate-twinkle animate-delay-4" />
          </>
        )}
      </svg>
    </div>
  );
};

// メインアプリケーションコンポーネント
const RuneDivinationApp: React.FC = () => {
  const [currentRune, setCurrentRune] = useState<Rune | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const drawRune = () => {
    setIsReading(true);
    setShowResult(false);
    
    // 魔法の演出のため少し待つ
    setTimeout(() => {
      const randomRune = runes[Math.floor(Math.random() * runes.length)];
      const reversed = Math.random() < 0.5; // 50%の確率で逆位置
      
      setCurrentRune(randomRune);
      setIsReversed(reversed);
      setShowResult(true);
      setIsReading(false);
    }, 2000);
  };

  const resetReading = () => {
    setCurrentRune(null);
    setShowResult(false);
    setIsReversed(false);
    setIsReading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 背景エフェクト */}
      <StarryBackground />
      <ShootingStar />
      <MagicalOrbs />
      
      {/* メインコンテンツ */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* ヘッダー */}
        <header className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-4 font-mystic">
            ✨ ラディッシュ占い師 ✨
          </h1>
          <h2 className="text-2xl md:text-3xl text-gradient-purple mb-2 font-mystic">
            古代ルーンの神秘占い
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            古来より伝わる神聖なルーン文字に込められた宇宙の叡智が、
            あなたの運命の扉を開く鍵となるでしょう
          </p>
        </header>

        {/* キャラクターとメイン操作エリア */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center mb-12">
            <RadishFortuneTeller isReading={isReading} />
            
            <div className="mt-8 text-center">
              {!showResult && !isReading && (
                <div className="animate-fade-in">
                  <p className="text-xl text-amber-200 mb-6 font-mystic magical-sparkle">
                    心を静め、質問を思い浮かべながら<br />
                    「ルーンを引く」ボタンを押してください
                  </p>
                  <button
                    onClick={drawRune}
                    className="btn-mystic text-xl px-8 py-4 animate-bounce"
                  >
                    🔮 ルーンを引く
                  </button>
                </div>
              )}
              
              {isReading && (
                <div className="animate-fade-in">
                  <p className="text-2xl text-amber-300 mb-4 animate-pulse font-mystic">
                    🌟 古代の叡智が降りてきています... 🌟
                  </p>
                  <div className="flex justify-center space-x-2">
                    <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce"></div>
                    <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce animate-delay-1"></div>
                    <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce animate-delay-2"></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 占い結果 */}
          {showResult && currentRune && (
            <div className="animate-fade-in">
              <div className="card-mystic text-center mb-8">
                <div className="mb-6">
                  <div className={`rune-symbol mx-auto mb-4 ${isReversed ? 'transform rotate-180' : ''}`}>
                    {currentRune.symbol}
                  </div>
                  <h3 className="text-3xl font-bold text-gradient mb-2 font-mystic">
                    {currentRune.name}
                    {isReversed && <span className="text-purple-400 ml-2">(逆位置)</span>}
                  </h3>
                  <h4 className="text-xl text-amber-300 mb-4 font-semibold">
                    {isReversed ? currentRune.reverseMeaning : currentRune.meaning}
                  </h4>
                </div>
                
                <div className="bg-gray-800 bg-opacity-50 rounded-lg p-6 mb-6">
                  <p className="fortune-text mb-6">
                    {isReversed ? currentRune.reverseDescription : currentRune.description}
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-2">
                    {(isReversed ? currentRune.reverseKeywords : currentRune.keywords).map((keyword, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-gray-900 rounded-full text-sm font-semibold"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={resetReading}
                  className="btn-mystic"
                >
                  🔄 もう一度占う
                </button>
              </div>
            </div>
          )}
        </div>

        {/* フッター */}
        <footer className="text-center mt-16 text-gray-400">
          <p className="text-sm">
            ✨ ルーンの加護があなたと共にありますように ✨
          </p>
          <p className="text-xs mt-2 opacity-70">
            © 2025 ラディッシュ占い師 - 古代ルーン占いアプリ
          </p>
        </footer>
      </div>
    </div>
  );
};

export default RuneDivinationApp;
