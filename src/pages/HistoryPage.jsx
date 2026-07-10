import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import './HistoryPage.css';

function HistoryPage() {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await api.get('/calc-history');
      setHistory(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };
const handleDelete = async (id) => {
  try {
    await api.delete(`/calc-history/${id}`);
    fetchHistory();
  } catch (error) {
    console.error('Error:', error);
  }
};
  return (
    <div className="history-page">
      <h1>計算履歴</h1>
     {history.map(item => (
  <div key={item.id} className="history-item">
    <p>元価格: {item.originalPrice}円</p>
    <p>割引率: {item.discountRate}%</p>
    <p>割引後: {item.discountedPrice}円</p>    <button 
      className="delete-button"
      onClick={() => handleDelete(item.id)}
    >
      削除
    </button>



  </div>
))}
         

 

      <button 
        className="back-button"
        onClick={() => navigate('/')}
      >
        計算に戻る
      </button>

</div>
  );
}
export default HistoryPage;

