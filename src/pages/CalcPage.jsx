import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

import './CalcPage.css';

function CalcPage() {
  const [originalPrice, setOriginalPrice] = useState('');
  const [discountRate, setDiscountRate] = useState('');
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  const handleCalculate = async () => {
    if (!originalPrice || !discountRate) {
      alert('価格と割引率を入力してください');
      return;
    }

    try {
      const discountedPrice = Math.floor(originalPrice * (1 - discountRate / 100));
      
      // バックエンドに保存
      const response = await api.post('/calc-history', {

        originalPrice: parseInt(originalPrice),
        discountRate: parseInt(discountRate),
        discountedPrice: discountedPrice
      });

      setResult(response.data);
      setOriginalPrice('');
      setDiscountRate('');
    } catch (error) {
      console.error('計算保存に失敗しました:', error);
      alert('計算の保存に失敗しました');
    }
  };

  return (
    <div className="calc-page">
      <h1>%るん - 割引計算</h1>
      
      <div className="calc-form">
        <div className="form-group">
          <label>元価格 (円)</label>
          <input
            type="number"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
            placeholder="例: 1000"
          />
        </div>

        <div className="form-group">
          <label>割引率 (%)</label>
          <input
            type="number"
            value={discountRate}
            onChange={(e) => setDiscountRate(e.target.value)}
            placeholder="例: 20"
          />
        </div>

        <button onClick={handleCalculate} className="calc-button">
          計算する
        </button>
      </div>

      {result && (
        <div className="result">
          <h2>計算結果</h2>
          <p>元価格: {result.originalPrice}円</p>
          <p>割引率: {result.discountRate}%</p>
          <p className="final-price">割引後: {result.discountedPrice}円</p>
        </div>
      )}

      <button onClick={() => navigate('/history')} className="history-button">
        計算履歴を見る
      </button>
    </div>
  );
}

export default CalcPage;
